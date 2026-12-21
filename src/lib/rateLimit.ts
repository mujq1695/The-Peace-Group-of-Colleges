import { createHash } from "node:crypto";
import { db } from "@/lib/db";

export const visitorAddress = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

/** Counts one attempt and says whether `key` has now made more than `max` in 15 minutes. */
export async function isOverLimit(key: string, max: number): Promise<boolean> {
  const hash = createHash("sha256").update(key).digest("hex");
  await db().query("DELETE FROM rate_limits WHERE resets_at < now()");
  const { rows } = await db().query<{ hits: number }>(
    `INSERT INTO rate_limits (key, hits, resets_at) VALUES ($1, 1, now() + interval '15 minutes')
     ON CONFLICT (key) DO UPDATE SET hits = rate_limits.hits + 1
     RETURNING hits`,
    [hash]
  );
  return rows[0].hits > max;
}
