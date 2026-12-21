/**
 * The admission application contract shared by the public form, the API route and, later, the
 * staff portal and its database. See docs/portal-system-plan.md for the workflow.
 */

/** Every status in the portal workflow. The public form only ever creates "submitted". */
export type ApplicationStatus =
  | "draft"
  | "submitted"
  | "under-review"
  | "assessment-scheduled"
  | "waitlisted"
  | "accepted"
  | "enrolled"
  | "rejected"
  | "cancelled";

/** The family can still cancel from these. */
export const CANCELLABLE_STATUSES: ApplicationStatus[] = [
  "submitted",
  "under-review",
  "assessment-scheduled",
  "waitlisted",
  "accepted",
];

/** What staff can set in the portal. */
export const STAFF_STATUSES: ApplicationStatus[] = [
  "under-review",
  "assessment-scheduled",
  "waitlisted",
  "accepted",
  "enrolled",
  "rejected",
  "cancelled",
];

/** Who is looking at applications in the portal. Everyone but a super admin has one campus. */
export type StaffViewer =
  | { role: "super-admin" }
  | { role: "campus-admin" | "admissions-officer"; campusSlug: string };

/** What "Track My Application" shows. Leaves out the address, CNIC, marks and contact details. */
export type TrackedApplication = {
  reference: string;
  status: ApplicationStatus;
  studentName: string;
  campusSlug: string;
  className: string;
  session: string;
  submittedOn: string;
  /** What the campus wrote with the latest status, such as a test date. */
  statusMessage?: string;
  canCancel: boolean;
};

/** Raw form state: every field is a string so it can be bound to inputs and sent as JSON. */
export const EMPTY_APPLICATION = {
  studentName: "",
  fatherName: "",
  gender: "",
  dateOfBirth: "",
  studentCnic: "",

  campusSlug: "",
  classApplied: "",
  program: "",
  residence: "day-scholar",

  hasPreviousSchool: "",
  previousSchool: "",
  previousClass: "",
  previousYear: "",
  resultStatus: "",
  board: "",
  marksObtained: "",
  marksTotal: "",

  guardianRelation: "father",
  guardianName: "",
  phone: "",
  alternatePhone: "",
  email: "",
  city: "",
  address: "",

  notes: "",
  declaration: "",
};

export type ApplicationValues = typeof EMPTY_APPLICATION;
export type ApplicationField = keyof ApplicationValues;
export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

/** What gets stored: cleaned values, grouped, with fields that don't apply left out. */
export type ApplicationRecord = {
  /** Given to the family. With the phone number, it opens "Track My Application". */
  reference: string;
  session: string;
  status: ApplicationStatus;
  submittedAt: string;
  /** Decides which campus's staff can see the application and which office is notified. */
  campusSlug: string;
  /** phone + student name + date of birth, as the duplicate check in the portal plan needs. */
  duplicateKey: string;
  classApplied: string;
  program?: string;
  residence: string;
  student: {
    name: string;
    fatherName: string;
    gender: string;
    dateOfBirth: string;
    cnic?: string;
  };
  previousEducation?: {
    school: string;
    classCompleted: string;
    year: number;
    resultStatus: string;
    board?: string;
    marksObtained?: number;
    marksTotal?: number;
  };
  guardian: {
    relation: string;
    name: string;
    phone: string;
    alternatePhone?: string;
    email?: string;
    city: string;
    address: string;
  };
  notes?: string;
  /** What staff told the family with the latest status. */
  statusMessage?: string;
};

/** One entry in an application's history. */
export type ApplicationEvent = {
  status: ApplicationStatus;
  /** Empty when the family did it. */
  staffName: string | null;
  /** Internal to staff. */
  note: string | null;
  /** Told to the family. */
  message: string | null;
  at: string;
};
