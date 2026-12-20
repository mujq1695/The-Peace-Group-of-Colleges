import { campuses } from "@/data/campuses";
import {
  admissionClasses,
  examBoards,
  genders,
  guardianRelations,
  intermediatePrograms,
  residenceOptions,
  resultStatuses,
  yesNo,
} from "@/data/admissions";
import type { SelectOption } from "@/lib/types";
import {
  EMPTY_APPLICATION,
  type ApplicationErrors,
  type ApplicationField,
  type ApplicationRecord,
  type ApplicationValues,
} from "@/lib/applications/types";

/** Form steps in order, with the fields each one owns (used to jump back to a server error). */
export const STEP_FIELDS: ApplicationField[][] = [
  ["studentName", "fatherName", "gender", "dateOfBirth", "studentCnic"],
  ["campusSlug", "classApplied", "program", "residence"],
  [
    "hasPreviousSchool",
    "previousSchool",
    "previousClass",
    "previousYear",
    "board",
    "resultStatus",
    "marksObtained",
    "marksTotal",
  ],
  [
    "guardianRelation",
    "guardianName",
    "phone",
    "alternatePhone",
    "email",
    "city",
    "address",
  ],
  ["notes", "declaration"],
];

export const FIELD_LIMITS: Partial<Record<ApplicationField, number>> = {
  studentName: 80,
  fatherName: 80,
  guardianName: 80,
  previousSchool: 120,
  email: 120,
  city: 60,
  address: 250,
  notes: 500,
};
const DEFAULT_LIMIT = 60;

// Letters from any script (names may be typed in Urdu), plus spaces, dots, hyphens, apostrophes.
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]+$/u;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

const isOption = (options: SelectOption[], value: string) =>
  options.some((option) => option.value === value);
const classRank = (value: string) => admissionClasses.findIndex((item) => item.value === value);
const digits = (value: string) => value.replace(/\D/g, "");

/** 1st Year applicants always have earlier schooling, so the yes/no question is skipped. */
export const isIntermediate = (values: ApplicationValues) => values.classApplied === "class-11";
export const hasPreviousSchool = (values: ApplicationValues) =>
  isIntermediate(values) || values.hasPreviousSchool === "yes";
/** Board exams start in Class 9, so the board only matters from there up. */
export const needsBoard = (values: ApplicationValues) =>
  hasPreviousSchool(values) &&
  (isIntermediate(values) || classRank(values.previousClass) >= classRank("class-9"));

/** Pakistani mobile in any common form (0342-3131444, +92 342 3131444) to +923423131444. */
export function normalizeMobile(value: string): string | null {
  const match = digits(value).match(/^(?:0092|92|0)?(3\d{9})$/);
  return match ? `+92${match[1]}` : null;
}

export function normalizePhone(value: string): string | null {
  const mobile = normalizeMobile(value);
  if (mobile) return mobile;
  const landline = digits(value).match(/^(?:0092|92|0)([1-9]\d{7,9})$/);
  return landline ? `+92${landline[1]}` : null;
}

/** Shows a stored +92 number the way people here write it: 0342-3131444. Landlines get no hyphen. */
export function localPhone(value: string): string {
  return value.replace(/^\+92/, "0").replace(/^(03\d{2})(\d{7})$/, "$1-$2");
}

/** Tidies a typed reference (pg 2026 abc234) to PG-2026-ABC234. */
export function normalizeReference(value: string): string | null {
  const match = value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .match(/^PG(\d{4})([A-Z0-9]{6})$/);
  return match ? `PG-${match[1]}-${match[2]}` : null;
}

/** Formats a CNIC / B-Form number as 12345-1234567-1 while it is being typed. */
export function formatCnic(value: string): string {
  const d = digits(value).slice(0, 13);
  return [d.slice(0, 5), d.slice(5, 12), d.slice(12)].filter(Boolean).join("-");
}

function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) ? date : null;
}

function ageOn(birth: Date, today: Date): number {
  const age = today.getUTCFullYear() - birth.getUTCFullYear();
  const hadBirthday =
    today.getUTCMonth() > birth.getUTCMonth() ||
    (today.getUTCMonth() === birth.getUTCMonth() && today.getUTCDate() >= birth.getUTCDate());
  return hadBirthday ? age : age - 1;
}

export function nameError(value: string, label: string): string | undefined {
  if (!value.trim()) return `Enter ${label}.`;
  if (!NAME_PATTERN.test(value.trim())) return "Use letters only, at least 2.";
}

function validateAll(values: ApplicationValues, today: Date): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const add = (field: ApplicationField, message: string | undefined | false) => {
    if (message && !errors[field]) errors[field] = message;
  };

  // Student
  add("studentName", nameError(values.studentName, "the student's full name"));
  add("fatherName", nameError(values.fatherName, "the father's name"));
  add("gender", !isOption(genders, values.gender) && "Select the student's gender.");
  const birth = parseDate(values.dateOfBirth);
  if (!birth) add("dateOfBirth", "Enter the date of birth.");
  else if (birth > today) add("dateOfBirth", "The date of birth can't be in the future.");
  else if (ageOn(birth, today) < 2 || ageOn(birth, today) > 25)
    add("dateOfBirth", "Check the year: students are usually 2 to 25 years old.");
  add(
    "studentCnic",
    values.studentCnic.trim() !== "" &&
      digits(values.studentCnic).length !== 13 &&
      "A B-Form or CNIC number has 13 digits. Leave it blank if you don't have it."
  );

  // Campus and class
  add(
    "campusSlug",
    !campuses.some((campus) => campus.slug === values.campusSlug) && "Choose a campus."
  );
  add("classApplied", !isOption(admissionClasses, values.classApplied) && "Choose a class.");
  add(
    "program",
    isIntermediate(values) &&
      !isOption(intermediatePrograms, values.program) &&
      "Choose a program."
  );
  add("residence", !isOption(residenceOptions, values.residence) && "Choose one.");

  // Previous education
  if (!isIntermediate(values))
    add("hasPreviousSchool", !isOption(yesNo, values.hasPreviousSchool) && "Choose yes or no.");
  if (hasPreviousSchool(values)) {
    add("previousSchool", !values.previousSchool.trim() && "Enter the school's name.");
    const lastRank = classRank(values.previousClass);
    const appliedRank = classRank(values.classApplied);
    if (lastRank < 0) add("previousClass", "Choose the last class attended.");
    else if (isIntermediate(values) && lastRank < classRank("class-10"))
      add("previousClass", "1st Year needs Class 10 (Matric) or above.");
    else if (appliedRank >= 0 && lastRank > appliedRank)
      add("previousClass", "This is higher than the class you're applying for.");
    const year = Number(values.previousYear);
    const thisYear = today.getUTCFullYear();
    if (!/^\d{4}$/.test(values.previousYear) || year < thisYear - 20 || year > thisYear + 1)
      add("previousYear", `Enter a year, for example ${thisYear}.`);
    if (needsBoard(values)) add("board", !isOption(examBoards, values.board) && "Choose a board.");
    add("resultStatus", !isOption(resultStatuses, values.resultStatus) && "Choose one.");

    if (values.resultStatus === "declared") {
      const { marksObtained, marksTotal } = values;
      const required = isIntermediate(values);
      const whole = /^\d{1,5}$/;
      if (required || marksObtained || marksTotal) {
        add("marksObtained", !whole.test(marksObtained) && "Enter marks as a whole number.");
        add(
          "marksTotal",
          (!whole.test(marksTotal) || Number(marksTotal) === 0) && "Enter the total marks."
        );
        if (!errors.marksObtained && !errors.marksTotal)
          add(
            "marksObtained",
            Number(marksObtained) > Number(marksTotal) && "This is more than the total marks."
          );
      }
    }
  }

  // Guardian and contact
  add(
    "guardianRelation",
    !isOption(guardianRelations, values.guardianRelation) && "Choose one."
  );
  if (values.guardianRelation !== "father")
    add("guardianName", nameError(values.guardianName, "the parent or guardian's name"));
  add("phone", !normalizeMobile(values.phone) && "Enter a mobile number like 0342-3131444.");
  add(
    "alternatePhone",
    values.alternatePhone.trim() !== "" &&
      !normalizePhone(values.alternatePhone) &&
      "Enter a full number with its code, like 0992-406107."
  );
  add(
    "email",
    values.email.trim() !== "" &&
      !EMAIL_PATTERN.test(values.email.trim()) &&
      "Check the email address, for example name@example.com."
  );
  add("city", !values.city.trim() && "Enter your city or town.");
  add("address", values.address.trim().length < 5 && "Enter your home address.");

  // Declaration
  add("declaration", values.declaration !== "yes" && "Please confirm before submitting.");

  for (const field of Object.keys(EMPTY_APPLICATION) as ApplicationField[]) {
    const limit = FIELD_LIMITS[field] ?? DEFAULT_LIMIT;
    add(field, values[field].length > limit && `Keep this under ${limit} characters.`);
  }
  return errors;
}

/** Errors for one step, or for the whole application when `step` is left out. */
export function validateApplication(
  values: ApplicationValues,
  today: Date,
  step?: number
): ApplicationErrors {
  const errors = validateAll(values, today);
  if (step === undefined) return errors;
  return Object.fromEntries(
    STEP_FIELDS[step].filter((field) => errors[field]).map((field) => [field, errors[field]])
  );
}

/** Reads only known fields, as strings, from untrusted JSON (a request body or saved draft). */
export function readApplicationValues(input: unknown): ApplicationValues {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  const values = { ...EMPTY_APPLICATION };
  for (const field of Object.keys(values) as ApplicationField[]) {
    if (typeof source[field] === "string") values[field] = source[field];
  }
  return values;
}

/** Turns validated form values into the stored record. Call only when there are no errors. */
export function buildApplicationRecord(
  values: ApplicationValues,
  meta: { reference: string; session: string; submittedAt: string }
): ApplicationRecord {
  // Single-line text: line breaks are collapsed, so values are also safe in email subjects.
  const line = (value: string) => value.replace(/\s+/g, " ").trim();
  const optional = (value: string) => line(value) || undefined;
  const studentName = line(values.studentName);
  const phone = normalizeMobile(values.phone) ?? "";
  const hasMarks = values.resultStatus === "declared" && values.marksObtained !== "";

  return {
    ...meta,
    status: "submitted",
    campusSlug: values.campusSlug,
    duplicateKey: [phone, studentName.toLowerCase(), values.dateOfBirth].join("|"),
    classApplied: values.classApplied,
    program: isIntermediate(values) ? values.program : undefined,
    residence: values.residence,
    student: {
      name: studentName,
      fatherName: line(values.fatherName),
      gender: values.gender,
      dateOfBirth: values.dateOfBirth,
      cnic: values.studentCnic ? formatCnic(values.studentCnic) : undefined,
    },
    previousEducation: hasPreviousSchool(values)
      ? {
          school: line(values.previousSchool),
          classCompleted: values.previousClass,
          year: Number(values.previousYear),
          resultStatus: values.resultStatus,
          board: needsBoard(values) ? values.board : undefined,
          marksObtained: hasMarks ? Number(values.marksObtained) : undefined,
          marksTotal: hasMarks ? Number(values.marksTotal) : undefined,
        }
      : undefined,
    guardian: {
      relation: values.guardianRelation,
      name: line(values.guardianRelation === "father" ? values.fatherName : values.guardianName),
      phone,
      alternatePhone: normalizePhone(values.alternatePhone) ?? undefined,
      email: optional(values.email)?.toLowerCase(),
      city: line(values.city),
      address: line(values.address),
    },
    notes: values.notes.trim() || undefined,
  };
}
