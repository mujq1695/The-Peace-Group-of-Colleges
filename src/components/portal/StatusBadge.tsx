import { applicationStatuses } from "@/data/applicationStatus";
import type { ApplicationStatus } from "@/lib/applications/types";

const OPEN = "border-navy text-navy";
const CLOSED = "border-border text-text-secondary";
// New ones stand out, because they are waiting for someone.
const CLASSES: Partial<Record<ApplicationStatus, string>> = {
  submitted: "border-gold bg-gold text-navy",
  enrolled: "border-navy bg-navy text-white",
  rejected: CLOSED,
  cancelled: CLOSED,
};

export default function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-block rounded-md border px-2.5 py-1 text-xs font-semibold ${CLASSES[status] ?? OPEN}`}
    >
      {applicationStatuses[status].label}
    </span>
  );
}
