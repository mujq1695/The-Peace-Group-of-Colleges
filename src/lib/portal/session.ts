import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { hashToken, newToken, type Staff } from "@/lib/portal/accounts";

const COOKIE = "peace-portal";
// One working day: office computers are shared.
const HOURS = 12;

export async function startSession(staffId: string): Promise<void> {
  const token = newToken();
  await db().query("DELETE FROM staff_sessions WHERE expires_at < now()");
  await db().query(
    `WITH login AS (UPDATE staff_accounts SET last_login_at = now() WHERE id = $2)
     INSERT INTO staff_sessions (token_hash, staff_id, expires_at)
     VALUES ($1, $2, now() + make_interval(hours => $3))`,
    [hashToken(token), staffId, HOURS]
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/portal",
    maxAge: HOURS * 60 * 60,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) await db().query("DELETE FROM staff_sessions WHERE token_hash = $1", [hashToken(token)]);
  store.delete({ name: COOKIE, path: "/portal" });
}

/** The signed-in account, read fresh from the database on every request. */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const { rows } = await db().query<Staff>(
    `SELECT a.id, a.full_name AS name, a.email, a.role, a.campus_slug AS "campusSlug"
     FROM staff_sessions s JOIN staff_accounts a ON a.id = s.staff_id
     WHERE s.token_hash = $1 AND s.expires_at > now() AND a.is_active`,
    [hashToken(token)]
  );
  return rows[0] ?? null;
});

/** Identifies this sign-in among the person's others. */
export async function currentSessionHash(): Promise<string> {
  return hashToken((await cookies()).get(COOKIE)?.value ?? "");
}

/** Every portal page and action starts with this. */
export async function requireStaff(): Promise<Staff> {
  return (await getStaff()) ?? redirect("/portal/login");
}
