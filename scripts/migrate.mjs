// Applies new files in db/migrations, in name order. Safe to run again: finished ones are skipped.
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

// Neon's direct connection suits schema changes better than its pooled one.
const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set. Add it to .env.local (see docs/deployment.md).");
  process.exit(1);
}

const folder = new URL("../db/migrations/", import.meta.url);
const client = new pg.Client({ connectionString });
await client.connect();
try {
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())"
  );
  const { rows } = await client.query("SELECT name FROM schema_migrations");
  const applied = new Set(rows.map((row) => row.name));
  const pending = (await readdir(folder)).filter((f) => f.endsWith(".sql") && !applied.has(f)).sort();

  for (const name of pending) {
    await client.query("BEGIN");
    try {
      await client.query(await readFile(new URL(name, folder), "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [name]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw new Error(`${name} failed and was undone: ${error.message}`);
    }
    console.log(`Applied ${name}`);
  }
  if (pending.length === 0) console.log("The database is already up to date.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
