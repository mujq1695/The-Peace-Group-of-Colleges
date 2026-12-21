// Creates the first super admin, or a new password link for an existing one.
// Usage: npm run portal:create-admin -- "Full Name" name@example.com [https://site-address]
import { createHash, randomBytes } from "node:crypto";
import pg from "pg";

const [name, email, site = "http://localhost:3000"] = process.argv.slice(2);
if (!name || !email?.includes("@") || !process.env.DATABASE_URL) {
  console.error('Usage: npm run portal:create-admin -- "Full Name" name@example.com [https://site-address]');
  console.error("DATABASE_URL must be set in .env.local.");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query(
    `INSERT INTO staff_accounts (email, full_name, role) VALUES (lower($1), $2, 'super-admin')
     ON CONFLICT (lower(email)) DO NOTHING`,
    [email, name]
  );
  const { rows } = await client.query(
    "SELECT id FROM staff_accounts WHERE lower(email) = lower($1) AND role = 'super-admin' AND is_active",
    [email]
  );
  if (rows.length === 0) throw new Error("That email belongs to an account that isn't an active super admin.");

  // Must match createPasswordLink in src/lib/portal/accounts.ts.
  const token = randomBytes(32).toString("base64url");
  await client.query(
    "INSERT INTO staff_password_links (token_hash, staff_id, expires_at) VALUES ($1, $2, now() + interval '24 hours')",
    [createHash("sha256").update(token).digest("hex"), rows[0].id]
  );
  console.log(`\nOpen this link within 24 hours to choose a password. It works once:\n\n${site.replace(/\/$/, "")}/portal/set-password?token=${token}\n`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
