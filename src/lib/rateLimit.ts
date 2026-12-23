import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";

export const visitorAddress = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

/** Counts one attempt and says whether `key` has now made more than `max` in 15 minutes. */
export async function isOverLimit(key: string, max: number): Promise<boolean> {
  const hash = createHash("sha256").update(key).digest("hex");
  // Old rows are harmless, so they are only swept up now and then.
  if (Math.random() < 0.02) await db().query("DELETE FROM rate_limits WHERE resets_at < now()");
  const { rows } = await db().query<{ hits: number }>(
    `INSERT INTO rate_limits (key, hits, resets_at) VALUES ($1, 1, now() + interval '15 minutes')
     ON CONFLICT (key) DO UPDATE SET
       hits = CASE WHEN rate_limits.resets_at < now() THEN 1 ELSE rate_limits.hits + 1 END,
       resets_at = CASE WHEN rate_limits.resets_at < now() THEN excluded.resets_at
                        ELSE rate_limits.resets_at END
     RETURNING hits`,
    [hash]
  );
  return rows[0].hits > max;
}

/**
 * For the public forms, limited per visitor. If the count can't be kept the form still works:
 * turning a family away is worse than letting a little spam in.
 */
export async function isFlooding(form: string, headers: Headers, max: number): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    return await isOverLimit(`${form}:${visitorAddress(headers)}`, max);
  } catch (error) {
    console.error("Rate limit not checked:", error);
    return false;
  }
}

export const tooManyRequests = () =>
  NextResponse.json(
    { ok: false, error: "too-many" },
    { status: 429, headers: { "Retry-After": "900" } }
  );
