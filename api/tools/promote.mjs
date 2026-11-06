/**
 * Promotion d'un compte existant au rôle admin (modération).
 *
 * Usage : npm run promote -- <email>   (depuis le dossier api/)
 */
import { Client } from 'pg';

const email = process.argv[2];
if (!email) {
  console.error('Usage : npm run promote -- <email>');
  process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL manquant — vérifier api/.env");
  process.exit(1);
}

const client = new Client({ connectionString });
await client.connect();

const result = await client.query(
  `UPDATE users SET role = 'admin' WHERE email = $1 RETURNING email, pseudo, role`,
  [email.toLowerCase()],
);

if (result.rowCount === 0) {
  console.error(`Aucun compte pour ${email} — l'utilisateur doit d'abord s'inscrire.`);
} else {
  const { email: mail, pseudo, role } = result.rows[0];
  console.log(`OK : ${mail} (${pseudo}) est maintenant « ${role} ».`);
}

await client.end();
