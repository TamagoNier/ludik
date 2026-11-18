/**
 * Seeds the local database with demo accounts, reviews and community rules.
 *
 * Usage (from api/, with the API started once so the tables exist):
 *   npm run seed
 *
 * Idempotent: every account under the demo domain is deleted (with its posts,
 * lists and reports, via ON DELETE CASCADE) and recreated. Demo measurements
 * for the revenue dashboard are tied to demo accounts and replaced too. Real accounts are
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

/** Same pseudo-random sequence, over the last 30 days (revenue dashboard). */
function recentDate() {
  return new Date(Date.now() - Math.floor(random() * 30 * 24 * 3600 * 1000));
}
const pick = (values) => values[Math.floor(random() * values.length)];

/** Kept in line with src/data/shops.ts, sponsored.ts and ads.ts. */
const SHOP_GAMES = {
  ataniere: ['just-one', 'codenames', 'cascadia', 'azul', 'wingspan', 'heat', 'sky-team', 'dune-imperium'],
  jcl: ['codenames', 'dixit', 'catan', 'carcassonne', 'ticket-to-ride', 'splendor', 'pandemic', 'skyjo'],
  'king-jouet': ['dobble', 'skyjo', 'six-qui-prend', 'cluedo', 'catan', 'dixit', 'taco-chat'],
};
const SPONSORED = ['just-one', 'cascadia', 'sky-team', 'heat', 'dixit'];
const AD_IDS = ['cafe-des-pions', 'sleeves-and-co', 'festival-du-de'];
const PREMIUM_COUNT = 7;
/** [type, count, row builder] for the demo measurements. */
const METRIC_PLAN = [
  ['qr_scan', 64, () => { const shop = pick(Object.keys(SHOP_GAMES)); return { shop, game: pick(SHOP_GAMES[shop]) }; }],
  ['shop_click', 96, () => { const shop = pick(Object.keys(SHOP_GAMES)); return { shop, game: pick(SHOP_GAMES[shop]) }; }],
  ['sponsor_view', 620, () => ({ game: pick(SPONSORED) })],
  ['sponsor_click', 48, () => ({ game: pick(SPONSORED) })],
  ['ad_view', 1450, () => ({ ad: pick(AD_IDS) })],
  ['ad_click', 22, () => ({ ad: pick(AD_IDS) })],
];

const emailOf = (pseudo) => `${pseudo.replace(/[^a-z0-9]/g, '_')}@${DEMO_DOMAIN}`;

const client = new Client({ connectionString });
await client.connect();
try {
  await client.query('BEGIN');
  // Measurements keep no user once it is deleted (SET NULL): remove them first.
  await client.query(
    'DELETE FROM metrics WHERE "userId" IN (SELECT id FROM users WHERE email LIKE $1)',
    [`%@${DEMO_DOMAIN}`],
  );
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

  // Revenue dashboard: a few premium accounts and 30 days of measurements.
  const demoIds = [...ids.values()];
  for (const id of demoIds.slice(0, PREMIUM_COUNT)) {
    const since = recentDate();
    await client.query(
      `UPDATE users SET plan = 'premium', premium_since = $2 WHERE id = $1`,
      [id, since],
    );
    await client.query(
      `INSERT INTO metrics (type, "userId", created_at) VALUES ('premium_start', $1, $2)`,
      [id, since],
    );
  }
  let metricCount = PREMIUM_COUNT;
  for (const [type, count, build] of METRIC_PLAN) {
    for (let index = 0; index < count; index += 1) {
      const row = build();
      await client.query(
        `INSERT INTO metrics (type, game_id, shop_id, ad_id, "userId", created_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [type, row.game ?? null, row.shop ?? null, row.ad ?? null, pick(demoIds), recentDate()],
      );
      metricCount += 1;
    }
  }

  await client.query('COMMIT');
  console.log(
    `Seed OK: ${removed.rowCount} old demo accounts removed, ${pseudos.length} accounts, ` +
      `${reviews.length} reviews, ${rules.length} community rules, ` +
      `${PREMIUM_COUNT} premium accounts, ${metricCount} measurements.`,
  );
  console.log(`Demo sign-in: <pseudo>@${DEMO_DOMAIN} (e.g. ${emailOf(pseudos[0])}).`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Seed failed, nothing was changed:', error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
