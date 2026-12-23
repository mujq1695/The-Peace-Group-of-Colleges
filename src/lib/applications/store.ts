import type { PoolClient } from "pg";
import { db, transaction } from "@/lib/db";
import {
  CANCELLABLE_STATUSES,
  type ApplicationEvent,
  type ApplicationRecord,
  type ApplicationStatus,
  type StaffViewer,
} from "@/lib/applications/types";
import type { Staff } from "@/lib/portal/accounts";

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
  status_message: string | null;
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
  statusMessage: row.status_message ?? undefined,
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
    `UPDATE applications SET status = 'cancelled', status_message = NULL, updated_at = now()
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
 * Campus staff are always held to their own campus, whatever they ask for. A super admin sees
 * every campus, or the one asked for. IN_CAMPUS takes the result as $1; null is every campus.
 */
function visibleCampus(viewer: StaffViewer, requested?: string): string | null {
  if (viewer.role === "super-admin") return requested || null;
  if (!viewer.campusSlug) throw new Error("A campus account needs a campus.");
  return viewer.campusSlug;
}
const IN_CAMPUS = "($1::text IS NULL OR campus_slug = $1)";

export type ApplicationFilters = {
  campusSlug?: string;
  status?: ApplicationStatus;
  session?: string;
  /** Part of a reference, a name or a phone number. */
  search?: string;
};

/** For the staff portal, newest first, with how many match in total. */
export async function listApplications(
  viewer: StaffViewer,
  {
    campusSlug,
    status,
    session,
    search = "",
    limit = 25,
    offset = 0,
  }: ApplicationFilters & { limit?: number; offset?: number } = {}
): Promise<{ applications: ApplicationRecord[]; total: number }> {
  const text = search.trim();
  // Numbers are stored as +92..., and people type 03...
  const digits = /^[\d\s+-]+$/.test(text) ? text.replace(/\D/g, "").replace(/^(92|0)/, "") : "";
  const { rows } = await db().query<ApplicationRow & { total: number }>(
    `SELECT *, count(*) OVER ()::int AS total FROM applications
     WHERE ${IN_CAMPUS}
       AND ($2::text IS NULL OR status = $2)
       AND ($3 = '' OR strpos(lower(reference), lower($3)) > 0
         OR strpos(lower(student_name), lower($3)) > 0
         OR strpos(lower(student->>'fatherName'), lower($3)) > 0
         OR ($4 <> '' AND strpos(guardian_phone, $4) > 0))
       AND ($5::text IS NULL OR session = $5)
     ORDER BY submitted_at DESC, id DESC LIMIT $6 OFFSET $7`,
    [
      visibleCampus(viewer, campusSlug),
      status ?? null,
      text,
      digits,
      session ?? null,
      limit,
      offset,
    ]
  );
  return { applications: rows.map(toRecord), total: rows[0]?.total ?? 0 };
}

export async function countByStatus(
  viewer: StaffViewer,
  campusSlug?: string
): Promise<Partial<Record<ApplicationStatus, number>>> {
  const { rows } = await db().query<{ status: ApplicationStatus; count: number }>(
    `SELECT status, count(*)::int AS count FROM applications WHERE ${IN_CAMPUS} GROUP BY status`,
    [visibleCampus(viewer, campusSlug)]
  );
  return Object.fromEntries(rows.map((row) => [row.status, row.count]));
}

/** One application with its history, oldest first. Null if it's another campus's. */
export async function getApplication(
  viewer: StaffViewer,
  reference: string
): Promise<{ record: ApplicationRecord; events: ApplicationEvent[] } | null> {
  const { rows } = await db().query<ApplicationRow & { id: string }>(
    `SELECT * FROM applications WHERE ${IN_CAMPUS} AND reference = $2`,
    [visibleCampus(viewer), reference]
  );
  if (rows.length === 0) return null;
  const events = await db().query<Omit<ApplicationEvent, "at"> & { at: Date }>(
    `SELECT e.status, s.full_name AS "staffName", e.note, e.message, e.created_at AS at
     FROM application_events e LEFT JOIN staff_accounts s ON s.id = e.staff_id
     WHERE e.application_id = $1 ORDER BY e.created_at, e.id`,
    [rows[0].id]
  );
  return {
    record: toRecord(rows[0]),
    events: events.rows.map((event) => ({ ...event, at: event.at.toISOString() })),
  };
}

/**
 * Records a status set by staff. `from` is the status they were looking at: returns null if it
 * has changed since, or if the application isn't theirs.
 */
export async function changeStatus(
  staff: Staff,
  reference: string,
  change: { from: ApplicationStatus; to: ApplicationStatus; note: string; message: string }
): Promise<ApplicationRecord | null> {
  return transaction(async (client) => {
    const { rows } = await client.query<ApplicationRow & { id: string }>(
      `UPDATE applications SET status = $4, status_message = $5, updated_at = now()
       WHERE ${IN_CAMPUS} AND reference = $2 AND status = $3 AND status <> 'cancelled'
       RETURNING *`,
      [visibleCampus(staff), reference, change.from, change.to, change.message || null]
    );
    if (rows.length === 0) return null;
    await client.query(
      `INSERT INTO application_events (application_id, status, staff_id, note, message)
       VALUES ($1, $2, $3, $4, $5)`,
      [rows[0].id, change.to, staff.id, change.note || null, change.message || null]
    );
    return toRecord(rows[0]);
  });
}

type StatusCounts = Partial<Record<ApplicationStatus, number>>;

export type ApplicationReport = {
  byStatus: StatusCounts;
  byCampus: Record<string, StatusCounts>;
  byClass: Record<string, number>;
  /** Days with applications, oldest first, as YYYY-MM-DD in Pakistan time. */
  byDay: { day: string; count: number }[];
  /** Still "submitted" after a week. */
  overdue: number;
};

/** The numbers behind the reports page, for one session. */
export async function reportApplications(
  viewer: StaffViewer,
  { campusSlug, session }: { campusSlug?: string; session: string }
): Promise<ApplicationReport> {
  // One query, because each trip to the database is slow from a distance. Every row belongs to one
  // of the three groupings, and the columns of the others are null.
  const { rows } = await db().query<{
    campus_slug: string | null;
    status: ApplicationStatus | null;
    class_applied: string | null;
    day: string | null;
    count: number;
    overdue: number;
  }>(
    `SELECT campus_slug, status, class_applied, day, count(*)::int AS count,
       (count(*) FILTER (WHERE is_overdue))::int AS overdue
     FROM (
       SELECT campus_slug, status, class_applied,
         to_char(submitted_at AT TIME ZONE 'Asia/Karachi', 'YYYY-MM-DD') AS day,
         status = 'submitted' AND submitted_at < now() - interval '7 days' AS is_overdue
       FROM applications WHERE ${IN_CAMPUS} AND session = $2
     ) AS found
     GROUP BY GROUPING SETS ((campus_slug, status), (class_applied), (day))
     ORDER BY day`,
    [visibleCampus(viewer, campusSlug), session]
  );

  const report: ApplicationReport = {
    byStatus: {},
    byCampus: {},
    byClass: {},
    byDay: [],
    overdue: 0,
  };
  for (const row of rows) {
    if (row.day) report.byDay.push({ day: row.day, count: row.count });
    else if (row.class_applied) report.byClass[row.class_applied] = row.count;
    else if (row.campus_slug && row.status) {
      report.byStatus[row.status] = (report.byStatus[row.status] ?? 0) + row.count;
      (report.byCampus[row.campus_slug] ??= {})[row.status] = row.count;
      report.overdue += row.overdue;
    }
  }
  return report;
}

/** Sessions that have applications the viewer may see, newest first. */
export async function listSessions(viewer: StaffViewer): Promise<string[]> {
  const { rows } = await db().query<{ session: string }>(
    `SELECT DISTINCT session FROM applications WHERE ${IN_CAMPUS} ORDER BY session DESC`,
    [visibleCampus(viewer)]
  );
  return rows.map((row) => row.session);
}
