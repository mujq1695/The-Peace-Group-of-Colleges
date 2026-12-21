import { ADMISSIONS_EMAIL } from "@/data/admissions";
import { applicationStatuses } from "@/data/applicationStatus";
import { applicationSections, classLabel, formatDate } from "@/lib/applications/format";
import { renderEmail } from "@/lib/email/template";
import type { EmailMessage } from "@/lib/email/send";
import { publicUrl } from "@/lib/site";
import { localPhone } from "@/lib/applications/validation";
import {
  CANCELLABLE_STATUSES,
  type ApplicationRecord,
  type TrackedApplication,
} from "@/lib/applications/types";
import type { Campus } from "@/lib/types";

export const toTracked = (record: ApplicationRecord): TrackedApplication => ({
  reference: record.reference,
  status: record.status,
  studentName: record.student.name,
  campusSlug: record.campusSlug,
  className: classLabel(record),
  session: record.session,
  submittedOn: formatDate(record.submittedAt),
  statusMessage: record.statusMessage,
  canCancel: CANCELLABLE_STATUSES.includes(record.status),
});

const trackingUrl = (reference: string) => publicUrl(`/track?reference=${reference}`);

/** The full application, for the chosen campus, with a copy to the head office. */
export function campusEmail(record: ApplicationRecord, campus: Campus): EmailMessage {
  const { student, guardian } = record;
  const className = classLabel(record);

  return {
    to: campus.contact.email ?? ADMISSIONS_EMAIL,
    cc: campus.contact.email && ADMISSIONS_EMAIL,
    replyTo: guardian.email,
    subject: `New application ${record.reference}: ${student.name}, ${className}`,
    ...renderEmail({
      eyebrow: `Admissions ${record.session}`,
      title: "New Application Received",
      preview: `${student.name}, ${className}, ${campus.name}`,
      intro: [
        `A new application has been submitted on the website for ${campus.name}. Please contact the family to arrange the next step.`,
      ],
      highlight: { label: "Reference number", value: record.reference },
      sections: applicationSections(record, campus.name),
      button: { label: `Call ${localPhone(guardian.phone)}`, href: `tel:${guardian.phone}` },
    }),
  };
}

/** Tells the campus that the family cancelled on the website. */
export function cancellationEmail(record: ApplicationRecord, campus: Campus): EmailMessage {
  return {
    to: campus.contact.email ?? ADMISSIONS_EMAIL,
    cc: campus.contact.email && ADMISSIONS_EMAIL,
    replyTo: record.guardian.email,
    subject: `Application cancelled ${record.reference}: ${record.student.name}`,
    ...renderEmail({
      eyebrow: `Admissions ${record.session}`,
      title: "Application Cancelled",
      preview: `${record.student.name}, ${classLabel(record)}, ${campus.name}`,
      intro: [
        `The family has cancelled this application to ${campus.name} on the website. No further action is needed.`,
      ],
      highlight: { label: "Reference number", value: record.reference },
      sections: [
        {
          heading: "Application",
          rows: [
            ["Student", record.student.name],
            ["Class", classLabel(record)],
            ["Received", formatDate(record.submittedAt)],
            ["Parent or guardian", record.guardian.name],
            ["Mobile", localPhone(record.guardian.phone)],
          ],
        },
      ],
    }),
  };
}

/** Tells the family about a status change, with the campus's own message if it wrote one. */
export function statusEmail(record: ApplicationRecord, campus: Campus, to: string): EmailMessage {
  const status = applicationStatuses[record.status];
  return {
    to,
    replyTo: campus.contact.email,
    subject: `Application ${record.reference}: ${status.label}`,
    ...renderEmail({
      eyebrow: `Admissions ${record.session}`,
      title: status.label,
      preview: `An update on the application for ${record.student.name}.`,
      intro: [
        `Dear ${record.guardian.name},`,
        `There is an update on the application for ${record.student.name} to ${campus.name}.`,
        status.message,
      ],
      quote: record.statusMessage,
      highlight: { label: "Your reference number", value: record.reference },
      sections: [
        {
          heading: "Your campus",
          rows: [
            ["Address", campus.contact.address],
            ["Phone", campus.contact.phone.join("\n")],
            ["Email", campus.contact.email],
          ],
        },
      ],
      button: { label: "Track Your Application", href: trackingUrl(record.reference) },
      outro: [`With best wishes,\nAdmissions Office, ${campus.name}`],
    }),
  };
}

/** Confirmation for the family. Leaves out the CNIC, address and other private details. */
export function guardianEmail(
  record: ApplicationRecord,
  campus: Campus,
  to: string,
  trackable: boolean
): EmailMessage {
  return {
    to,
    replyTo: campus.contact.email,
    subject: `Application received: ${record.reference}`,
    ...renderEmail({
      eyebrow: `Admissions ${record.session}`,
      title: "Thank You for Applying",
      preview: `We have received the application for ${record.student.name}.`,
      intro: [
        `Dear ${record.guardian.name},`,
        `Thank you for choosing The PEACE Group for ${record.student.name}. We have received your application, and it is now with the admissions office at ${campus.name}.`,
      ],
      highlight: { label: "Your reference number", value: record.reference },
      sections: [
        {
          heading: "Application summary",
          rows: [
            ["Student", record.student.name],
            ["Class", classLabel(record)],
            ["Campus", campus.name],
            ["Session", record.session],
            ["Received", formatDate(record.submittedAt)],
          ],
        },
        {
          heading: "Your campus",
          rows: [
            ["Address", campus.contact.address],
            ["Phone", campus.contact.phone.join("\n")],
            ["Email", campus.contact.email],
          ],
        },
      ],
      steps: {
        heading: "What happens next",
        items: [
          `The campus office will contact you on ${localPhone(record.guardian.phone)}.`,
          "Keep the student's birth certificate, previous school record and recent photographs ready.",
          "Mention your reference number whenever you contact us about this application.",
        ],
      },
      button: trackable
        ? { label: "Track Your Application", href: trackingUrl(record.reference) }
        : undefined,
      outro: [
        "If any of these details are wrong, reply to this email or call the campus.",
        `With best wishes,\nAdmissions Office, ${campus.name}`,
      ],
    }),
  };
}
