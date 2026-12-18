import type { SelectOption } from "@/lib/types";

/** The session new applications are tagged with. Change it here when a new session opens. */
export const ADMISSION_SESSION = "2026-2027";

export const ADMISSIONS_EMAIL = "admission@thepeace.edu.pk";
export const ADMISSIONS_PHONE = "0342-3131444";

/**
 * Classes open for admission, lowest to highest (validation relies on this order). The `value`
 * strings are stored with every application, so don't rename one once real data exists.
 */
export const admissionClasses: (SelectOption & { group: string })[] = [
  { value: "montessori-junior", label: "Montessori Junior", group: "Montessori" },
  { value: "montessori-senior", label: "Montessori Senior", group: "Montessori" },
  { value: "montessori-advance", label: "Montessori Advance", group: "Montessori" },
  { value: "class-1", label: "Class 1", group: "Primary" },
  { value: "class-2", label: "Class 2", group: "Primary" },
  { value: "class-3", label: "Class 3", group: "Primary" },
  { value: "class-4", label: "Class 4", group: "Primary" },
  { value: "class-5", label: "Class 5", group: "Primary" },
  { value: "class-6", label: "Class 6", group: "Middle" },
  { value: "class-7", label: "Class 7", group: "Middle" },
  { value: "class-8", label: "Class 8", group: "Middle" },
  { value: "class-9", label: "Class 9", group: "Matriculation" },
  { value: "class-10", label: "Class 10", group: "Matriculation" },
  { value: "class-11", label: "1st Year (F.Sc / I.C.S)", group: "Intermediate" },
];

export const intermediatePrograms: SelectOption[] = [
  { value: "pre-medical", label: "F.Sc Pre-Medical" },
  { value: "pre-engineering", label: "F.Sc Pre-Engineering" },
  { value: "ics", label: "I.C.S (Computer Science)" },
];

export const examBoards: SelectOption[] = [
  { value: "bise-abbottabad", label: "BISE Abbottabad" },
  { value: "bise-mardan", label: "BISE Mardan" },
  { value: "bise-peshawar", label: "BISE Peshawar" },
  { value: "bise-swat", label: "BISE Swat" },
  { value: "bise-malakand", label: "BISE Malakand" },
  { value: "bise-kohat", label: "BISE Kohat" },
  { value: "bise-bannu", label: "BISE Bannu" },
  { value: "bise-dikhan", label: "BISE D.I. Khan" },
  { value: "fbise", label: "Federal Board (FBISE)" },
  { value: "other", label: "Other board" },
];

export const genders: SelectOption[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export const residenceOptions: SelectOption[] = [
  { value: "day-scholar", label: "Day scholar" },
  { value: "boarder", label: "Boarder" },
];

export const yesNo: SelectOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const resultStatuses: SelectOption[] = [
  { value: "declared", label: "Result received" },
  { value: "awaited", label: "Result awaited" },
];

export const guardianRelations: SelectOption[] = [
  { value: "father", label: "Father" },
  { value: "mother", label: "Mother" },
  { value: "guardian", label: "Other guardian" },
];

export function optionLabel(options: SelectOption[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value;
}
