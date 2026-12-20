import type { PoolClient } from "pg";
import { db } from "@/lib/db";
import {
  CANCELLABLE_STATUSES,
  type ApplicationRecord,
  type ApplicationStatus,
  type StaffViewer,
} from "@/lib/applications/types";

/**
 * Every read and write of stored applications. Staff pages must go through functions that take a
 * `StaffViewer`, so a campus can only ever be given its own applications.
 */

type ApplicationRow = {
  reference: string;
  session: string;
  status: ApplicationStatus;
  submitted_at: Date;
  campus_slug: string;
  duplicate_key: string;
  class_applied: string;
  program: string | null;
  residence: string;
  student: ApplicationRecord["student"];
  guardian: ApplicationRecord["guardian"];
  previous_education: ApplicationRecord["previousEducation"] | null;
  notes: string | null;
};

const toRecord = (row: ApplicationRow): ApplicationRecord => ({
  reference: row.reference,
  session: row.session,
  status: row.status,
  submittedAt: row.submitted_at.toISOString(),
  campusSlug: row.campus_slug,
  duplicateKey: row.duplicate_key,
  classApplied: row.class_applied,
  program: row.program ?? undefined,
  residence: row.residence,
  student: row.student,
  guardian: row.guardian,
  previousEducation: row.previous_education ?? undefined,
  notes: row.notes ?? undefined,
});

/**
 * Saves a new application. If the student already has an active one this session, saves nothing
 * and returns that one instead.
 */
export async function saveApplication(
  client: PoolClient,
  record: ApplicationRecord
): Promise<ApplicationRecord | null> {
  const { rows } = await client.query<{ id: string }>(
    `INSERT INTO applications (
       reference, session, status, campus_slug, duplicate_key, class_applied, program, residence,
       student_name, guardian_phone, student, guardian, previous_education, notes, submitted_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
     ON CONFLICT (session, duplicate_key) WHERE status NOT IN ('enrolled', 'rejected', 'cancelled')
     DO NOTHING
     RETURNING id`,
    [
      record.reference,
      record.session,
      record.status,
      record.campusSlug,
      record.duplicateKey,
      record.classApplied,
      record.program,
      record.residence,
      record.student.name,
      record.guardian.phone,
      record.student,
      record.guardian,
      record.previousEducation,
      record.notes,
      record.submittedAt,
    ]
  );
  if (rows.length > 0) {
    await client.query("INSERT INTO application_events (application_id, status) VALUES ($1, $2)", [
      rows[0].id,
      record.status,
    ]);
    return null;
  }

  const existing = await client.query<ApplicationRow>(
    `SELECT * FROM applications
     WHERE session = $1 AND duplicate_key = $2
       AND status NOT IN ('enrolled', 'rejected', 'cancelled')`,
    [record.session, record.duplicateKey]
  );
  if (existing.rows.length === 0) throw new Error("The earlier application was just closed.");
  return toRecord(existing.rows[0]);
}

/** For the family: needs both the reference and the mobile number on the application. */
export async function findApplication(
  reference: string,
  phone: string
): Promise<ApplicationRecord | null> {
  const { rows } = await db().query<ApplicationRow>(
    "SELECT * FROM applications WHERE reference = $1 AND guardian_phone = $2",
    [reference, phone]
  );
  return rows.length > 0 ? toRecord(rows[0]) : null;
}

/** Cancels for the family. Returns null if nothing matches or it can no longer be cancelled. */
export async function cancelApplication(
  client: PoolClient,
  reference: string,
  phone: string
): Promise<ApplicationRecord | null> {
  const { rows } = await client.query<ApplicationRow & { id: string }>(
    `UPDATE applications SET status = 'cancelled', updated_at = now()
     WHERE reference = $1 AND guardian_phone = $2 AND status = ANY($3)
     RETURNING *`,
    [reference, phone, CANCELLABLE_STATUSES]
  );
  if (rows.length === 0) return null;
  await client.query(
    "INSERT INTO application_events (application_id, status, note) VALUES ($1, 'cancelled', $2)",
    [rows[0].id, "Cancelled by the family on the website"]
  );
  return toRecord(rows[0]);
}

/**
 * For the staff portal, newest first: a super admin gets every campus, or one if asked for;
 * campus staff always get their own campus only, whatever they ask for.
 */
export async function listApplications(
  viewer: StaffViewer,
  { campusSlug, limit = 50, offset = 0 }: { campusSlug?: string; limit?: number; offset?: number } = {}
): Promise<ApplicationRecord[]> {
  const everyCampus = viewer.role === "super-admin" && !campusSlug;
  const campus = viewer.role === "super-admin" ? campusSlug : viewer.campusSlug;
  const { rows } = await db().query<ApplicationRow>(
    `SELECT * FROM applications
     WHERE ($1::boolean OR campus_slug = $2)
     ORDER BY submitted_at DESC, id DESC LIMIT $3 OFFSET $4`,
    [everyCampus, campus ?? null, limit, offset]
  );
  return rows.map(toRecord);
}
