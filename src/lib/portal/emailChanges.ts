import type { PoolClient } from "pg";
import { db, transaction } from "@/lib/db";
import { MANAGEABLE, hashToken, manageScope, newToken, type Staff } from "@/lib/portal/accounts";

export type EmailRequest = {
  id: string;
  staffId: string;
  name: string;
  email: string;
  newEmail: string;
  reason: string | null;
  createdAt: Date;
};

const REQUEST_COLUMNS = `r.id, r.staff_id AS "staffId", a.full_name AS name, a.email,
  r.new_email AS "newEmail", r.reason, r.created_at AS "createdAt"`;

export async function isEmailTaken(email: string): Promise<boolean> {
  const { rowCount } = await db().query(
    "SELECT 1 FROM staff_accounts WHERE lower(email) = lower($1)",
    [email]
  );
  return Boolean(rowCount);
}

/** Replaces the person's earlier request if it is still waiting. */
export async function requestEmailChange(staffId: string, newEmail: string, reason: string) {
  await db().query(
    `INSERT INTO staff_email_requests (staff_id, new_email, reason) VALUES ($1, lower($2), $3)
     ON CONFLICT (staff_id) WHERE status = 'pending'
     DO UPDATE SET new_email = EXCLUDED.new_email, reason = EXCLUDED.reason, created_at = now()`,
    [staffId, newEmail, reason || null]
  );
}

/** What a person's own page shows: a request waiting for approval, or a link waiting for them. */
export async function getOwnEmailChange(
  staffId: string
): Promise<{ newEmail: string; stage: "approval" | "confirmation" } | null> {
  const { rows } = await db().query(
    `SELECT new_email AS "newEmail", 'approval' AS stage FROM staff_email_requests
       WHERE staff_id = $1 AND status = 'pending'
     UNION ALL
     SELECT new_email, 'confirmation' FROM staff_email_links
       WHERE staff_id = $1 AND expires_at > now()
     LIMIT 1`,
    [staffId]
  );
  return rows[0] ?? null;
}

/** Waiting requests from people the viewer manages, oldest first. */
export async function listEmailRequests(viewer: Staff): Promise<EmailRequest[]> {
  const { rows } = await db().query<EmailRequest>(
    `SELECT ${REQUEST_COLUMNS} FROM staff_email_requests r JOIN staff_accounts a ON a.id = r.staff_id
     WHERE ${MANAGEABLE} AND r.status = 'pending' AND a.is_active AND a.id <> $3
     ORDER BY r.created_at`,
    [...manageScope(viewer), viewer.id]
  );
  return rows;
}

/** Records the decision. Null if someone else already decided or it isn't theirs to decide. */
export async function decideEmailRequest(
  client: PoolClient,
  viewer: Staff,
  requestId: string,
  approve: boolean
): Promise<EmailRequest | null> {
  const { rows } = await client.query<EmailRequest>(
    `UPDATE staff_email_requests r SET status = $5, decided_by = $3, decided_at = now()
     FROM staff_accounts a
     WHERE a.id = r.staff_id AND ${MANAGEABLE} AND r.id = $4 AND r.status = 'pending'
       AND a.is_active AND a.id <> $3
     RETURNING ${REQUEST_COLUMNS}`,
    [...manageScope(viewer), viewer.id, requestId, approve ? "approved" : "rejected"]
  );
  return rows[0] ?? null;
}

/** A one-time token for /portal/confirm-email, replacing any earlier one. */
export async function createEmailLink(
  client: Pick<PoolClient, "query">,
  staffId: string,
  newEmail: string,
  hours: number
): Promise<string> {
  const token = newToken();
  await client.query(
    `INSERT INTO staff_email_links (staff_id, token_hash, new_email, expires_at)
     VALUES ($1, $2, lower($3), now() + make_interval(hours => $4))
     ON CONFLICT (staff_id) DO UPDATE SET token_hash = EXCLUDED.token_hash,
       new_email = EXCLUDED.new_email, expires_at = EXCLUDED.expires_at`,
    [staffId, hashToken(token), newEmail, hours]
  );
  return token;
}

/** Uses up the link and changes the email. Throws a unique violation if it was taken meanwhile. */
export async function confirmEmailWithLink(
  token: string
): Promise<{ name: string; oldEmail: string; newEmail: string } | null> {
  return transaction(async (client) => {
    const { rows } = await client.query<{
      staff_id: string;
      name: string;
      oldEmail: string;
      newEmail: string;
    }>(
      `DELETE FROM staff_email_links l USING staff_accounts a
       WHERE l.token_hash = $1 AND l.expires_at > now() AND a.id = l.staff_id AND a.is_active
       RETURNING l.staff_id, a.full_name AS name, a.email AS "oldEmail", l.new_email AS "newEmail"`,
      [hashToken(token)]
    );
    if (rows.length === 0) return null;
    const { staff_id: id, ...change } = rows[0];
    await client.query("UPDATE staff_accounts SET email = $2 WHERE id = $1", [id, change.newEmail]);
    // Password links already sent went to the old address.
    await client.query("DELETE FROM staff_password_links WHERE staff_id = $1", [id]);
    return change;
  });
}
