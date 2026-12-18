import { campuses } from "@/data/campuses";
import { EMAIL_PATTERN, nameError, normalizePhone } from "@/lib/applications/validation";

export const EMPTY_CONTACT = { name: "", phone: "", email: "", campus: "", message: "" };
export type ContactValues = typeof EMPTY_CONTACT;
export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_FIELDS = Object.keys(EMPTY_CONTACT) as ContactField[];
export const CONTACT_LIMITS: Record<ContactField, number> = {
  name: 80,
  phone: 30,
  email: 120,
  campus: 60,
  message: 2000,
};

/** Shared by the form and the API route. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  const name = nameError(values.name, "your full name");
  if (name) errors.name = name;
  if (!normalizePhone(values.phone)) errors.phone = "Enter a number like 0342-3131444.";
  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim()))
    errors.email = "Check the email address, for example name@example.com.";
  if (values.campus && !campuses.some((campus) => campus.slug === values.campus))
    errors.campus = "Choose a campus from the list.";
  if (values.message.trim().length < 10) errors.message = "Write a short message.";

  for (const field of CONTACT_FIELDS) {
    if (!errors[field] && values[field].length > CONTACT_LIMITS[field])
      errors[field] = `Keep this under ${CONTACT_LIMITS[field]} characters.`;
  }
  return errors;
}

/** Reads only known fields, as strings, from an untrusted request body. */
export function readContactValues(input: unknown): ContactValues {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  const values = { ...EMPTY_CONTACT };
  for (const field of CONTACT_FIELDS) {
    if (typeof source[field] === "string") values[field] = source[field];
  }
  return values;
}
