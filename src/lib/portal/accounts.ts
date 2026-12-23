import { createHash, randomBytes } from "node:crypto";
import type { PoolClient } from "pg";
import type { StaffViewer } from "@/lib/applications/types";
import { db, transaction } from "@/lib/db";
import { checkPassword, hashPassword } from "@/lib/portal/password";

export type Staff = StaffViewer & { id: string; name: string; email: string };
export type StaffRole = StaffViewer["role"];

export type StaffAccount = {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  campusSlug: string | null;
  isActive: boolean;
  hasPassword: boolean;
  lastLoginAt: Date | null;
};

export const newToken = () => randomBytes(32).toString("base64url");
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Super admins manage everyone; campus admins manage the admissions officers of their campus. */
export const canManageStaff = (viewer: StaffViewer) => viewer.role !== "admissions-officer";
/** A file of children's details leaves the portal's control, so only admins can download one. */
export const canExport = (viewer: StaffViewer) => viewer.role !== "admissions-officer";
// Expects the values of `manageScope` as $1 and $2.
export const MANAGEABLE = `($1 = 'super-admin'
  OR ($1 = 'campus-admin' AND role = 'admissions-officer' AND campus_slug = $2::text))`;
export const manageScope = (viewer: StaffViewer) => [
  viewer.role,
  viewer.role === "super-admin" ? null : viewer.campusSlug,
];

const ACCOUNT_COLUMNS = `id, full_name AS name, email, role, campus_slug AS "campusSlug",
  is_active AS "isActive", password_hash IS NOT NULL AS "hasPassword", last_login_at AS "lastLoginAt"`;

export async function listStaff(viewer: StaffViewer): Promise<StaffAccount[]> {
  const { rows } = await db().query<StaffAccount>(
    `SELECT ${ACCOUNT_COLUMNS} FROM staff_accounts WHERE ${MANAGEABLE}
     ORDER BY is_active DESC, campus_slug NULLS FIRST, full_name`,
    manageScope(viewer)
  );
  return rows;
}

/** An active account the viewer may manage, or null. */
export async function findManageableStaff(
  viewer: StaffViewer,
  id: string
): Promise<StaffAccount | null> {
  const { rows } = await db().query<StaffAccount>(
    `SELECT ${ACCOUNT_COLUMNS} FROM staff_accounts WHERE ${MANAGEABLE} AND id = $3 AND is_active`,
    [...manageScope(viewer), id]
  );
  return rows[0] ?? null;
}

export async function createStaff(
  client: PoolClient,
  viewer: StaffViewer,
  account: { name: string; email: string; role: StaffRole; campusSlug: string | null }
): Promise<string> {
  const allowed =
    viewer.role === "super-admin" ||
    (viewer.role === "campus-admin" &&
      account.role === "admissions-officer" &&
      account.campusSlug === viewer.campusSlug);
  if (!allowed) throw new Error("This account can't create that account.");
  const { rows } = await client.query<{ id: string }>(
    `INSERT INTO staff_accounts (full_name, email, role, campus_slug)
     VALUES ($1, lower($2), $3, $4) RETURNING id`,
    [account.name, account.email, account.role, account.campusSlug]
  );
  return rows[0].id;
}

/** Changes what the viewer may change. Their own role and campus always stay as they are. */
export async function updateStaffDetails(
  client: PoolClient,
  viewer: Staff,
  id: string,
  details: { name: string; role: StaffRole; campusSlug: string | null }
): Promise<boolean> {
  const isSuper = viewer.role === "super-admin";
  const { rowCount } = await client.query(
    `UPDATE staff_accounts SET full_name = $4,
       role = CASE WHEN $5 THEN $6 ELSE role END,
       campus_slug = CASE WHEN $5 THEN $7 ELSE campus_slug END
     WHERE ${MANAGEABLE} AND id = $3 AND is_active AND id <> $8`,
    [...manageScope(viewer), id, details.name, isSuper, details.role, details.campusSlug, viewer.id]
  );
  return Boolean(rowCount);
}

export async function setOwnName(staffId: string, name: string): Promise<void> {
  await db().query("UPDATE staff_accounts SET full_name = $2 WHERE id = $1", [staffId, name]);
}

/** Checks the current password, then signs out every other device. */
export async function changeOwnPassword(
  staffId: string,
  current: string,
  next: string,
  sessionHash: string
): Promise<boolean> {
  const { rows } = await db().query<{ password_hash: string | null }>(
    "SELECT password_hash FROM staff_accounts WHERE id = $1",
    [staffId]
  );
  if (!(await checkPassword(current, rows[0]?.password_hash ?? null))) return false;
  const hash = await hashPassword(next);
  await transaction(async (client) => {
    await client.query("UPDATE staff_accounts SET password_hash = $2 WHERE id = $1", [
      staffId,
      hash,
    ]);
    await client.query("DELETE FROM staff_password_links WHERE staff_id = $1", [staffId]);
    await client.query("DELETE FROM staff_sessions WHERE staff_id = $1 AND token_hash <> $2", [
      staffId,
      sessionHash,
    ]);
  });
  return true;
}

/** Suspends or restores an account. Suspending also signs the person out everywhere. */
export async function setStaffActive(
  viewer: Staff,
  id: string,
  isActive: boolean
): Promise<boolean> {
  return transaction(async (client) => {
    const { rowCount } = await client.query(
      `UPDATE staff_accounts SET is_active = $3 WHERE ${MANAGEABLE} AND id = $4 AND id <> $5`,
      [...manageScope(viewer), isActive, id, viewer.id]
    );
    if (!rowCount) return false;
    if (!isActive) {
      await client.query("DELETE FROM staff_sessions WHERE staff_id = $1", [id]);
      await client.query("DELETE FROM staff_password_links WHERE staff_id = $1", [id]);
      await client.query("DELETE FROM staff_email_links WHERE staff_id = $1", [id]);
    }
    return true;
  });
}

export async function findActiveStaffByEmail(
  email: string
): Promise<{ id: string; name: string; email: string } | null> {
  const { rows } = await db().query(
    `SELECT id, full_name AS name, email FROM staff_accounts
     WHERE lower(email) = lower($1) AND is_active`,
    [email]
  );
  return rows[0] ?? null;
}

/** Returns the account's id when the email and password are right and the account is active. */
export async function checkSignIn(email: string, password: string): Promise<string | null> {
  const { rows } = await db().query<{ id: string; password_hash: string | null }>(
    "SELECT id, password_hash FROM staff_accounts WHERE lower(email) = lower($1) AND is_active",
    [email]
  );
  return (await checkPassword(password, rows[0]?.password_hash ?? null)) ? rows[0].id : null;
}

/** A one-time token for /portal/set-password. */
export async function createPasswordLink(
  client: Pick<PoolClient, "query">,
  staffId: string,
  hours: number
): Promise<string> {
  const token = newToken();
  await client.query(
    `INSERT INTO staff_password_links (token_hash, staff_id, expires_at)
     VALUES ($1, $2, now() + make_interval(hours => $3))`,
    [hashToken(token), staffId, hours]
  );
  return token;
}

/** Uses up the link, sets the password and signs out every old session. False if it's no good. */
export async function setPasswordWithLink(token: string, password: string): Promise<boolean> {
  const hash = await hashPassword(password);
  return transaction(async (client) => {
    const { rows } = await client.query<{ staff_id: string }>(
      `DELETE FROM staff_password_links l USING staff_accounts a
       WHERE l.token_hash = $1 AND l.expires_at > now() AND a.id = l.staff_id AND a.is_active
       RETURNING l.staff_id`,
      [hashToken(token)]
    );
    if (rows.length === 0) return false;
    const id = rows[0].staff_id;
    await client.query("UPDATE staff_accounts SET password_hash = $2 WHERE id = $1", [id, hash]);
    await client.query("DELETE FROM staff_password_links WHERE staff_id = $1", [id]);
    await client.query("DELETE FROM staff_sessions WHERE staff_id = $1", [id]);
    return true;
  });
}
