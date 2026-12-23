import {
  admissionClasses,
  examBoards,
  genders,
  guardianRelations,
  intermediatePrograms,
  optionLabel,
  residenceOptions,
  resultStatuses,
} from "@/data/admissions";
import type { ApplicationRecord } from "@/lib/applications/types";
import { localPhone } from "@/lib/applications/validation";

const PAKISTAN_OFFSET_MS = 5 * 60 * 60 * 1000;

/** The calendar day in Pakistan at that moment, as YYYY-MM-DD. */
export const pakistanDay = (time: string | Date) =>
  new Date(new Date(time).getTime() + PAKISTAN_OFFSET_MS).toISOString().slice(0, 10);

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: value.includes("T") ? "Asia/Karachi" : "UTC",
  });

export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Karachi",
  });

export const classLabel = (record: Pick<ApplicationRecord, "classApplied" | "program">) =>
  [
    optionLabel(admissionClasses, record.classApplied),
    record.program && optionLabel(intermediatePrograms, record.program),
  ]
    .filter(Boolean)
    .join(", ");

type Section = { heading: string; rows: [label: string, value: string | undefined][] };

/** Every detail of an application, for the campus email and the portal. */
export function applicationSections(record: ApplicationRecord, campusName: string): Section[] {
  const { student, guardian, previousEducation: previous } = record;
  return [
    {
      heading: "Application",
      rows: [
        ["Campus", campusName],
        ["Session", record.session],
        ["Received", formatDate(record.submittedAt)],
        ["Class", classLabel(record)],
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
  ];
}
