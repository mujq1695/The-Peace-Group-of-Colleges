import { Pool, type PoolClient } from "pg";

export const isDatabaseConfigured = () => Boolean(process.env.DATABASE_URL);

let pool: Pool | undefined;

export function db(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 5_000,
    });
    // Neon closes idle connections; without a listener that would crash the server.
    pool.on("error", (error) => console.error("Idle database connection lost:", error.message));
  }
  return pool;
}

/** Runs `work` so that either everything it changes is saved or, if it throws, nothing is. */
export async function transaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await db().connect();
  let broken: Error | undefined;
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch((failure: Error) => {
      broken = failure;
    });
    throw error;
  } finally {
    client.release(broken);
  }
}
