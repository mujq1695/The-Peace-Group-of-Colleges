import type { ApplicationStatus } from "@/lib/applications/types";

/** The stages shown to families, in order. */
export const APPLICATION_STAGES = [
  "Submitted",
  "Under review",
  "Test or interview",
  "Decision",
  "Enrolled",
];

/** What families see for each status. `stage` is the index above; a cancelled one has none. */
export const applicationStatuses: Record<
  ApplicationStatus,
  { label: string; message: string; stage?: number }
> = {
  draft: {
    label: "Not submitted",
    message: "This application has not been submitted yet.",
  },
  submitted: {
    label: "Submitted",
    message:
      "We have received the application and it is waiting for review. The campus will contact you directly.",
    stage: 0,
  },
  "under-review": {
    label: "Under review",
    message: "The campus is reviewing the application and will contact you if it needs anything.",
    stage: 1,
  },
  "assessment-scheduled": {
    label: "Test or interview scheduled",
    message: "The campus has arranged a test or interview. Call them if you don't have the date.",
    stage: 2,
  },
  waitlisted: {
    label: "On the waiting list",
    message: "The class is full for now. The campus will contact you if a place opens.",
    stage: 3,
  },
  accepted: {
    label: "Accepted",
    message: "Congratulations! Contact the campus to complete the admission.",
    stage: 3,
  },
  enrolled: {
    label: "Enrolled",
    message: "Admission is complete. Welcome to The PEACE Group.",
    stage: 4,
  },
  rejected: {
    label: "Not accepted",
    message: "The campus could not offer a place this time. Call them if you have questions.",
    stage: 3,
  },
  cancelled: {
    label: "Cancelled",
    message: "This application was cancelled. You are welcome to apply again.",
  },
};
