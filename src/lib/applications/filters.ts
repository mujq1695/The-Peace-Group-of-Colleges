import { getCampusBySlug } from "@/data/campuses";
import type { ApplicationFilters } from "@/lib/applications/store";
import type { ApplicationStatus, StaffViewer } from "@/lib/applications/types";

/** Every status an application can be listed by, in the order it moves through them. */
export const LISTED_STATUSES: ApplicationStatus[] = [
  "submitted",
  "under-review",
  "assessment-scheduled",
  "waitlisted",
  "accepted",
  "enrolled",
  "rejected",
  "cancelled",
];

const SESSION_PATTERN = /^\d{4}-\d{4}$/;

/** The list's filters from a web address. Anything unknown is ignored. */
export function readFilters(
  param: (name: string) => string,
  viewer: StaffViewer
): ApplicationFilters {
  const session = param("session");
  return {
    campusSlug:
      viewer.role === "super-admin" ? getCampusBySlug(param("campus"))?.slug : undefined,
    status: LISTED_STATUSES.find((item) => item === param("status")),
    session: SESSION_PATTERN.test(session) ? session : undefined,
    search: param("q").slice(0, 80),
  };
}

/** The same filters back in an address, leaving out the empty ones. */
export function filterQuery(filters: ApplicationFilters & { page?: number }): string {
  const { campusSlug, status, session, search, page } = filters;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries({ campus: campusSlug, status, session, q: search, page }))
    if (value) query.set(key, String(value));
  return query.toString();
}
