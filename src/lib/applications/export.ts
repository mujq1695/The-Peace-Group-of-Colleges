import writeExcelFile, { type Row } from "write-excel-file/node";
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
import { applicationStatuses } from "@/data/applicationStatus";
import { getCampusBySlug } from "@/data/campuses";
import { pakistanDay } from "@/lib/applications/format";
import type { ApplicationRecord } from "@/lib/applications/types";
import { localPhone } from "@/lib/applications/validation";

type Value = string | number | Date | undefined;
type Column = { header: string; width: number; value: (record: ApplicationRecord) => Value };

// Days are midnight UTC, because Excel dates have no time zone.
const COLUMNS: Column[] = [
  { header: "Reference", width: 17, value: (r) => r.reference },
  { header: "Status", width: 26, value: (r) => applicationStatuses[r.status].label },
  { header: "Submitted", width: 13, value: (r) => new Date(pakistanDay(r.submittedAt)) },
  { header: "Session", width: 11, value: (r) => r.session },
  { header: "Campus", width: 30, value: (r) => getCampusBySlug(r.campusSlug)?.name },
  { header: "Class", width: 24, value: (r) => optionLabel(admissionClasses, r.classApplied) },
  {
    header: "Program",
    width: 24,
    value: (r) => r.program && optionLabel(intermediatePrograms, r.program),
  },
  { header: "Residence", width: 14, value: (r) => optionLabel(residenceOptions, r.residence) },
  { header: "Student", width: 24, value: (r) => r.student.name },
  { header: "Father's name", width: 24, value: (r) => r.student.fatherName },
  { header: "Gender", width: 9, value: (r) => optionLabel(genders, r.student.gender) },
  { header: "Date of birth", width: 13, value: (r) => new Date(r.student.dateOfBirth) },
  { header: "B-Form / CNIC", width: 17, value: (r) => r.student.cnic },
  { header: "Previous school", width: 28, value: (r) => r.previousEducation?.school },
  {
    header: "Last class",
    width: 14,
    value: (r) =>
      r.previousEducation && optionLabel(admissionClasses, r.previousEducation.classCompleted),
  },
  { header: "Year", width: 7, value: (r) => r.previousEducation?.year },
  {
    header: "Board",
    width: 18,
    value: (r) =>
      r.previousEducation?.board && optionLabel(examBoards, r.previousEducation.board),
  },
  {
    header: "Result",
    width: 16,
    value: (r) =>
      r.previousEducation && optionLabel(resultStatuses, r.previousEducation.resultStatus),
  },
  { header: "Marks obtained", width: 15, value: (r) => r.previousEducation?.marksObtained },
  { header: "Marks total", width: 12, value: (r) => r.previousEducation?.marksTotal },
  { header: "Guardian", width: 24, value: (r) => r.guardian.name },
  {
    header: "Relation",
    width: 11,
    value: (r) => optionLabel(guardianRelations, r.guardian.relation),
  },
  { header: "Mobile", width: 15, value: (r) => localPhone(r.guardian.phone) },
  {
    header: "Other number",
    width: 15,
    value: (r) => r.guardian.alternatePhone && localPhone(r.guardian.alternatePhone),
  },
  { header: "Email", width: 28, value: (r) => r.guardian.email },
  { header: "City", width: 16, value: (r) => r.guardian.city },
  { header: "Address", width: 40, value: (r) => r.guardian.address },
  { header: "Family's notes", width: 40, value: (r) => r.notes },
  { header: "Message to family", width: 40, value: (r) => r.statusMessage },
];

export async function toExcel(records: ApplicationRecord[]): Promise<Buffer> {
  const header: Row = COLUMNS.map((column) => ({
    value: column.header,
    fontWeight: "bold",
    textColor: "#FFFFFF",
    backgroundColor: "#1F337E",
  }));
  const rows: Row[] = records.map((record) =>
    COLUMNS.map((column) => {
      const value = column.value(record);
      // Always as text, so nothing a family typed can run as a formula.
      return typeof value === "string" ? { value, type: String } : value;
    })
  );
  return writeExcelFile([header, ...rows], {
    sheet: "Applications",
    columns: COLUMNS.map(({ width }) => ({ width })),
    stickyRowsCount: 1,
    autoFilter: {
      from: { row: 1, column: 1 },
      to: { row: records.length + 1, column: COLUMNS.length },
    },
    dateFormat: "dd mmm yyyy",
  }).toBuffer();
}

function csvCell(value: Value): string {
  if (value === undefined) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "number") return String(value);
  // Spreadsheets run text that starts like this as a formula; the quote mark stops that.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export function toCsv(records: ApplicationRecord[]): Buffer {
  const lines = [
    COLUMNS.map((column) => csvCell(column.header)),
    ...records.map((record) => COLUMNS.map((column) => csvCell(column.value(record)))),
  ];
  // The mark at the start tells Excel the file is UTF-8.
  return Buffer.from(`\uFEFF${lines.map((line) => line.join(",")).join("\r\n")}\r\n`);
}
