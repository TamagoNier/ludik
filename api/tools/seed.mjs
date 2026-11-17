/**
 * Seeds the local database with demo accounts, reviews and community rules.
 *
 * Usage (from api/, with the API started once so the tables exist):
 *   npm run seed
 *
 * Idempotent: every account under the demo domain is deleted (with its posts,
 * lists and reports, via ON DELETE CASCADE) and recreated. Real accounts are
 * never touched. Demo password: SEED_PASSWORD, or "ludik-demo-2026".
 */
import { readFileSync } from 'node:fs';
import bcrypt from 'bcryptjs';
import { Client } from 'pg';

const DEMO_DOMAIN = 'demo.ludik.test';
const password = process.env.SEED_PASSWORD ?? 'ludik-demo-2026';
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('DATABASE_URL missing: check api/.env');
  process.exit(1);
}

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../seed/${name}.json`, import.meta.url), 'utf8'));
const pseudos = read('users');
const reviews = read('reviews');
const rules = read('rules');

/** Deterministic pseudo-random dates over the last 120 days, so posts look lived-in. */
let state = 42;
function random() {
  state = (state * 1103515245 + 12345) % 2147483648;
  return state / 2147483648;
}
function pastDate() {
  return new Date(Date.now() - Math.floor(random() * 120 * 24 * 3600 * 1000));
}

const emailOf = (pseudo) => `${pseudo.replace(/[^a-z0-9]/g, '_')}@${DEMO_DOMAIN}`;

const client = new Client({ connectionString });
await client.connect();
try {
  await client.query('BEGIN');
  const removed = await client.query('DELETE FROM users WHERE email LIKE $1', [
    `%@${DEMO_DOMAIN}`,
  ]);

  const hash = await bcrypt.hash(password, 10);
  const ids = new Map();
  for (const pseudo of pseudos) {
    const { rows } = await client.query(
      `INSERT INTO users (email, password_hash, pseudo, created_at)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [emailOf(pseudo), hash, pseudo, pastDate()],
    );
    ids.set(pseudo, rows[0].id);
  }

  for (const review of reviews) {
    await client.query(
      `INSERT INTO reviews (game_id, "authorId", players, level, duration, rating, comment, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        review.game,
        ids.get(review.author),
        review.players,
        review.level,
        review.duration,
        review.rating,
        review.comment,
        pastDate(),
      ],
    );
  }

  for (const rule of rules) {
    await client.query(
      `INSERT INTO rule_posts (game_id, "authorId", kind, title, body, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [rule.game, ids.get(rule.author), rule.kind, rule.title, JSON.stringify(rule.body), pastDate()],
    );
  }

  await client.query('COMMIT');
  console.log(
    `Seed OK: ${removed.rowCount} old demo accounts removed, ${pseudos.length} accounts, ` +
      `${reviews.length} reviews, ${rules.length} community rules.`,
  );
  console.log(`Demo sign-in: <pseudo>@${DEMO_DOMAIN} (e.g. ${emailOf(pseudos[0])}).`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Seed failed, nothing was changed:', error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
