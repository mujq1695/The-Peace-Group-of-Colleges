import type { StaffRole } from "@/lib/portal/accounts";

/** Shared by the portal's forms and its server actions. */
export const MIN_PASSWORD_LENGTH = 10;
export const MAX_PASSWORD_LENGTH = 200;
export const MESSAGE_LIMIT = 1000;

export const ROLE_LABELS: Record<StaffRole, string> = {
  "super-admin": "Super Admin",
  "campus-admin": "Campus Admin",
  "admissions-officer": "Admissions Officer",
};
