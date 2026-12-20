import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { toTracked } from "@/lib/applications/emails";
import type { ApplicationRecord } from "@/lib/applications/types";
import { normalizeMobile, normalizeReference } from "@/lib/applications/validation";
import { db, isDatabaseConfigured } from "@/lib/db";
import { readFormBody } from "@/lib/readFormBody";

// Generous, because many people on one mobile network can share an address.
const MAX_LOOKUPS = 30;

async function tooManyLookups(request: Request): Promise<boolean> {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const key = createHash("sha256").update(`lookup:${address}`).digest("hex");
  await db().query("DELETE FROM rate_limits WHERE resets_at < now()");
  const { rows } = await db().query<{ hits: number }>(
    `INSERT INTO rate_limits (key, hits, resets_at) VALUES ($1, 1, now() + interval '15 minutes')
     ON CONFLICT (key) DO UPDATE SET hits = rate_limits.hits + 1
     RETURNING hits`,
    [key]
  );
  return rows[0].hits > MAX_LOOKUPS;
}

/**
 * Shared by tracking and cancelling: reads the reference and phone, limits guessing, and answers
 * with the application. A wrong reference and a wrong phone get the same "not found".
 */
export async function answerLookup(
  request: Request,
  action: (reference: string, phone: string) => Promise<ApplicationRecord | null>
): Promise<NextResponse> {
  const result = await readFormBody(request);
  if ("response" in result) return result.response;
  const fail = (error: string, status: number) =>
    NextResponse.json({ ok: false, error }, { status });

  const body = (result.body ?? {}) as Record<string, unknown>;
  const reference = normalizeReference(String(body.reference ?? ""));
  const phone = normalizeMobile(String(body.phone ?? ""));
  if (!reference || !phone) return fail("invalid-request", 422);
  if (!isDatabaseConfigured()) return fail("unavailable", 503);

  try {
    if (await tooManyLookups(request)) return fail("too-many", 429);
    const record = await action(reference, phone);
    if (!record) return fail("not-found", 404);
    return NextResponse.json({ ok: true, application: toTracked(record) });
  } catch (error) {
    console.error("Application lookup failed:", error);
    return fail("unavailable", 503);
  }
}
