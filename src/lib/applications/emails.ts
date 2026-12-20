import {
  ADMISSIONS_EMAIL,
  admissionClasses,
  examBoards,
  genders,
  guardianRelations,
  intermediatePrograms,
  optionLabel,
  residenceOptions,
  resultStatuses,
} from "@/data/admissions";
import { renderEmail } from "@/lib/email/template";
import type { EmailMessage } from "@/lib/email/send";
import { SITE_URL } from "@/lib/site";
import { localPhone } from "@/lib/applications/validation";
import {
  CANCELLABLE_STATUSES,
  type ApplicationRecord,
  type TrackedApplication,
} from "@/lib/applications/types";
import type { Campus } from "@/lib/types";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: value.includes("T") ? "Asia/Karachi" : "UTC",
  });

const classLabel = (record: ApplicationRecord) =>
  [
    optionLabel(admissionClasses, record.classApplied),
    record.program && optionLabel(intermediatePrograms, record.program),
  ]
    .filter(Boolean)
    .join(", ");

export const toTracked = (record: ApplicationRecord): TrackedApplication => ({
  reference: record.reference,
  status: record.status,
  studentName: record.student.name,
  campusSlug: record.campusSlug,
  className: classLabel(record),
  session: record.session,
  submittedOn: formatDate(record.submittedAt),
  canCancel: CANCELLABLE_STATUSES.includes(record.status),
});

/** On Vercel this is the live domain, so links work both before and after the domain is moved. */
const trackingUrl = (reference: string) => {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return `${host ? `https://${host}` : SITE_URL}/track?reference=${reference}`;
};

/** The full application, for the chosen campus, with a copy to the head office. */
export function campusEmail(record: ApplicationRecord, campus: Campus): EmailMessage {
  const { student, guardian, previousEducation: previous } = record;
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
      sections: [
        {
          heading: "Application",
          rows: [
            ["Campus", campus.name],
            ["Session", record.session],
            ["Received", formatDate(record.submittedAt)],
            ["Class", className],
            ["Residence", optionLabel(residenceOptions, record.residence)],
          ],
        },
        {
          heading: "Student",
          rows: [
            ["Name", student.name],
            ["Father's name", student.fatherName],
            ["Gender", optionLabel(genders, student.gender)],
            ["Date of birth", formatDate(student.dateOfBirth)],
            ["B-Form / CNIC", student.cnic],
          ],
        },
        {
          heading: "Previous education",
          rows: previous
            ? [
                ["School", previous.school],
                ["Last class", optionLabel(admissionClasses, previous.classCompleted)],
                ["Year", String(previous.year)],
                ["Board", previous.board && optionLabel(examBoards, previous.board)],
                ["Result", optionLabel(resultStatuses, previous.resultStatus)],
                [
                  "Marks",
                  previous.marksObtained === undefined
                    ? undefined
                    : `${previous.marksObtained} / ${previous.marksTotal}`,
                ],
              ]
            : [["School", "None, first-time admission"]],
        },
        {
          heading: "Parent or guardian",
          rows: [
            ["Name", guardian.name],
            ["Relation", optionLabel(guardianRelations, guardian.relation)],
            ["Mobile", localPhone(guardian.phone)],
            ["Other number", guardian.alternatePhone && localPhone(guardian.alternatePhone)],
            ["Email", guardian.email],
            ["City", guardian.city],
            ["Address", guardian.address],
            ["Notes", record.notes],
          ],
        },
      ],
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
