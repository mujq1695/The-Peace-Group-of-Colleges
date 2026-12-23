"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { applicationStatuses } from "@/data/applicationStatus";
import { campuses, getCampusBySlug } from "@/data/campuses";
import { statusEmail } from "@/lib/applications/emails";
import { changeStatus } from "@/lib/applications/store";
import { STAFF_STATUSES, type ApplicationStatus } from "@/lib/applications/types";
import { EMAIL_PATTERN, localPhone, nameError } from "@/lib/applications/validation";
import { db, transaction } from "@/lib/db";
import { deliverEmail } from "@/lib/email/send";
import {
  canManageStaff,
  changeOwnPassword,
  checkSignIn,
  createPasswordLink,
  createStaff,
  findActiveStaffByEmail,
  findManageableStaff,
  setOwnName,
  setPasswordWithLink,
  setStaffActive,
  updateStaffDetails,
  type StaffRole,
} from "@/lib/portal/accounts";
import {
  confirmEmailWithLink,
  createEmailLink,
  decideEmailRequest,
  isEmailTaken,
  requestEmailChange,
} from "@/lib/portal/emailChanges";
import {
  INVITE_HOURS,
  RESET_HOURS,
  confirmEmailEmail,
  emailChangedEmail,
  emailRequestRejectedEmail,
  passwordLinkEmail,
} from "@/lib/portal/emails";
import {
  MAX_PASSWORD_LENGTH,
  MESSAGE_LIMIT,
  MIN_PASSWORD_LENGTH,
  ROLE_LABELS,
} from "@/lib/portal/rules";
import { currentSessionHash, endSession, requireStaff, startSession } from "@/lib/portal/session";
import { isOverLimit, visitorAddress } from "@/lib/rateLimit";

/** What a form shows after it is sent. `email` refills that field after an error. */
export type FormState = { error?: string; notice?: string; email?: string };

const TOO_MANY = "Too many attempts. Please wait 15 minutes and try again.";
const SLOW_DOWN = "That's a lot of changes in a short time. Please wait 15 minutes and try again.";
// Per person in 15 minutes: far more than real work needs, but enough to stop a script or a
// stolen session from emailing hundreds of families or strangers.
const MAX_STATUS_CHANGES = 150;
const MAX_STAFF_EMAILS = 40;
const EMAIL_TAKEN = "An account with that email already exists.";
const isId = (value: unknown): value is string => /^\d{1,18}$/.test(String(value));
const isUniqueViolation = (error: unknown) =>
  typeof error === "object" && error !== null && "code" in error && error.code === "23505";

function text(form: FormData, name: string, limit: number): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}
/** Passwords are taken exactly as typed. */
const rawText = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};

/** The problem with a new password, if any. */
function passwordProblem(form: FormData): string | undefined {
  const password = rawText(form, "password");
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  if (password.length > MAX_PASSWORD_LENGTH) return "That password is too long.";
  if (password !== rawText(form, "confirm")) return "The two passwords don't match.";
}

/** The role and campus from a staff form. Only a super admin's choice counts. */
function readPosition(form: FormData): {
  role: StaffRole;
  campusSlug: string | null;
  problem?: string;
} {
  const role = text(form, "role", 40) as StaffRole;
  const campusSlug = role === "super-admin" ? null : text(form, "campusSlug", 60);
  const problem = !Object.hasOwn(ROLE_LABELS, role)
    ? "Choose a role."
    : campusSlug !== null && !campuses.some((campus) => campus.slug === campusSlug)
      ? "Choose a campus."
      : undefined;
  return { role, campusSlug, problem };
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email", 120).toLowerCase();
  const password = rawText(form, "password");
  if (!email || !password) return { error: "Enter your email and password.", email };

  const address = visitorAddress(await headers());
  const limited =
    (await isOverLimit(`sign-in:${address}`, 60)) ||
    (await isOverLimit(`sign-in:${address}:${email}`, 10));
  if (limited) return { error: TOO_MANY, email };

  const id =
    password.length <= MAX_PASSWORD_LENGTH ? await checkSignIn(email, password) : null;
  if (!id) return { error: "That email and password don't match an active account.", email };
  await startSession(id);
  redirect("/portal");
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/portal/login");
}

export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email", 120).toLowerCase();
  if (!EMAIL_PATTERN.test(email)) return { error: "Enter your email address.", email };
  if (await isOverLimit(`reset:${visitorAddress(await headers())}`, 10))
    return { error: TOO_MANY, email };
  const tooMany = await isOverLimit(`reset:${email}`, 3);

  // Sent after answering, so neither the answer nor its speed reveals who has an account.
  after(async () => {
    try {
      const staff = tooMany ? null : await findActiveStaffByEmail(email);
      if (!staff) return;
      const token = await createPasswordLink(db(), staff.id, RESET_HOURS);
      await deliverEmail(passwordLinkEmail(staff, token, false));
    } catch (error) {
      console.error("Password reset email not sent:", error);
    }
  });
  return {
    notice:
      "If that email has an account, a link to choose a new password is on its way. It works for one hour.",
  };
}

export async function setPassword(_: FormState, form: FormData): Promise<FormState> {
  const problem = passwordProblem(form);
  if (problem) return { error: problem };
  if (await isOverLimit(`set-password:${visitorAddress(await headers())}`, 20))
    return { error: TOO_MANY };
  if (!(await setPasswordWithLink(text(form, "token", 100), rawText(form, "password"))))
    return { error: "This link has expired or was already used. Ask for a new one." };
  redirect("/portal/login?ready=1");
}

export async function updateStatus(
  reference: string,
  from: ApplicationStatus,
  form: FormData
): Promise<FormState> {
  const staff = await requireStaff();
  const to = STAFF_STATUSES.find((status) => status === form.get("status"));
  if (!to) return { error: "Choose a status." };
  if (await isOverLimit(`status:${staff.id}`, MAX_STATUS_CHANGES)) return { error: SLOW_DOWN };

  let record;
  try {
    record = await changeStatus(staff, String(reference), {
      from,
      to,
      note: text(form, "note", MESSAGE_LIMIT),
      message: text(form, "message", MESSAGE_LIMIT),
    });
  } catch (error) {
    if (isUniqueViolation(error))
      return {
        error: "This student has another active application this session, so this one can't be reopened.",
      };
    console.error(`Status of ${reference} not changed:`, error);
    return { error: "The status could not be saved. Please try again." };
  }
  if (!record)
    return { error: "This application has changed since you opened it. Refresh the page first." };
  revalidatePath("/portal", "layout");

  const saved = `Saved as "${applicationStatuses[to].label}".`;
  const phone = localPhone(record.guardian.phone);
  if (form.get("notify") !== "yes") return { notice: `${saved} No email was sent.` };
  if (!record.guardian.email)
    return { notice: `${saved} The family gave no email address, so call them on ${phone}.` };
  try {
    const campus = getCampusBySlug(record.campusSlug);
    if (!campus) throw new Error(`Unknown campus ${record.campusSlug}`);
    await deliverEmail(statusEmail(record, campus, record.guardian.email));
    return { notice: `${saved} The family has been emailed.` };
  } catch (error) {
    console.error(`Status email for ${reference} not sent:`, error);
    return { error: `${saved} But the email could not be sent, so call the family on ${phone}.` };
  }
}

export async function addStaff(form: FormData): Promise<FormState> {
  const viewer = await requireStaff();
  if (!canManageStaff(viewer)) return { error: "Your account can't add staff." };

  const name = text(form, "name", 80);
  const email = text(form, "email", 120).toLowerCase();
  // A campus admin can only add admissions officers to their own campus, whatever is sent.
  const { role, campusSlug, problem } =
    viewer.role === "super-admin"
      ? readPosition(form)
      : { role: "admissions-officer" as const, campusSlug: viewer.campusSlug, problem: undefined };

  const badName = nameError(name, "the person's full name");
  if (badName) return { error: badName };
  if (!EMAIL_PATTERN.test(email)) return { error: "Check the email address." };
  if (problem) return { error: problem };
  if (await isOverLimit(`staff-email:${viewer.id}`, MAX_STAFF_EMAILS)) return { error: SLOW_DOWN };

  try {
    // Saved only if the invitation goes out, so nobody is left with an account they can't open.
    await transaction(async (client) => {
      const id = await createStaff(client, viewer, { name, email, role, campusSlug });
      const token = await createPasswordLink(client, id, INVITE_HOURS);
      await deliverEmail(passwordLinkEmail({ name, email }, token, true));
    });
  } catch (error) {
    if (isUniqueViolation(error)) return { error: EMAIL_TAKEN };
    console.error("Staff account not created:", error);
    return { error: "The invitation could not be sent, so the account was not created." };
  }
  revalidatePath("/portal/staff");
  return { notice: `Account created. ${name} has been emailed a link to choose a password.` };
}

export async function changeStaffAccess(id: string, isActive: boolean): Promise<FormState> {
  const viewer = await requireStaff();
  if (!isId(id) || !(await setStaffActive(viewer, id, isActive === true)))
    return { error: "You can't change that account." };
  revalidatePath("/portal/staff");
  return { notice: isActive ? "Account restored." : "Account suspended and signed out." };
}

export async function sendPasswordLink(id: string): Promise<FormState> {
  const viewer = await requireStaff();
  const account = isId(id) ? await findManageableStaff(viewer, id) : null;
  if (!account) return { error: "You can't change that account." };
  if (await isOverLimit(`staff-email:${viewer.id}`, MAX_STAFF_EMAILS)) return { error: SLOW_DOWN };
  try {
    const hours = account.hasPassword ? RESET_HOURS : INVITE_HOURS;
    const token = await createPasswordLink(db(), account.id, hours);
    await deliverEmail(passwordLinkEmail(account, token, !account.hasPassword));
  } catch (error) {
    console.error("Password link not sent:", error);
    return { error: "The email could not be sent. Please try again." };
  }
  return { notice: `A password link has been emailed to ${account.name}.` };
}

/**
 * Name, role and campus change at once. A new email has to be confirmed from that address first,
 * so a typing mistake can't lock someone out; an account nobody has opened yet is just re-invited.
 */
export async function editStaff(id: string, form: FormData): Promise<FormState> {
  const viewer = await requireStaff();
  const account = isId(id) ? await findManageableStaff(viewer, id) : null;
  if (!account || account.id === viewer.id) return { error: "You can't change that account." };

  const name = text(form, "name", 80);
  const email = text(form, "email", 120).toLowerCase();
  const badName = nameError(name, "the person's full name");
  if (badName) return { error: badName };
  if (!EMAIL_PATTERN.test(email)) return { error: "Check the email address." };
  const position =
    viewer.role === "super-admin"
      ? readPosition(form)
      : { role: account.role, campusSlug: account.campusSlug, problem: undefined };
  if (position.problem) return { error: position.problem };
  const newEmail = email !== account.email;
  if (newEmail && (await isEmailTaken(email))) return { error: EMAIL_TAKEN };
  if (newEmail && (await isOverLimit(`staff-email:${viewer.id}`, MAX_STAFF_EMAILS)))
    return { error: SLOW_DOWN };

  try {
    await transaction(async (client) => {
      if (!(await updateStaffDetails(client, viewer, id, { name, ...position })))
        throw new Error("The account can no longer be changed.");
      if (!newEmail) return;
      if (account.hasPassword) {
        const token = await createEmailLink(client, id, email, INVITE_HOURS);
        return deliverEmail(confirmEmailEmail(name, email, token));
      }
      await client.query("UPDATE staff_accounts SET email = $2 WHERE id = $1", [id, email]);
      await client.query("DELETE FROM staff_password_links WHERE staff_id = $1", [id]);
      const token = await createPasswordLink(client, id, INVITE_HOURS);
      await deliverEmail(passwordLinkEmail({ name, email }, token, true));
    });
  } catch (error) {
    if (isUniqueViolation(error)) return { error: EMAIL_TAKEN };
    console.error("Staff account not changed:", error);
    return { error: "Nothing was changed. Please try again." };
  }
  revalidatePath("/portal", "layout");
  if (!newEmail) return { notice: "Saved." };
  return {
    notice: account.hasPassword
      ? `Saved. The email changes once ${name} opens the link sent to ${email}.`
      : `Saved. A new invitation was sent to ${email}.`,
  };
}

export async function decideRequest(id: string, approve: boolean): Promise<FormState> {
  const viewer = await requireStaff();
  try {
    const request =
      isId(id) &&
      (await transaction(async (client) => {
        const decided = await decideEmailRequest(client, viewer, id, approve === true);
        if (decided && approve === true) {
          const token = await createEmailLink(
            client,
            decided.staffId,
            decided.newEmail,
            INVITE_HOURS
          );
          await deliverEmail(confirmEmailEmail(decided.name, decided.newEmail, token));
        } else if (decided) {
          await deliverEmail(emailRequestRejectedEmail(decided));
        }
        return decided;
      }));
    if (!request) return { error: "That request was already handled." };
  } catch (error) {
    console.error("Email request not decided:", error);
    return { error: "The email could not be sent, so nothing was changed. Please try again." };
  }
  revalidatePath("/portal/staff");
  return { notice: approve ? "Approved. They were sent a link to confirm it." : "Rejected." };
}

export async function updateOwnName(form: FormData): Promise<FormState> {
  const staff = await requireStaff();
  const name = text(form, "name", 80);
  const badName = nameError(name, "your full name");
  if (badName) return { error: badName };
  await setOwnName(staff.id, name);
  revalidatePath("/portal", "layout");
  return { notice: "Your name is saved." };
}

/** Super admins confirm the new address themselves; everyone else needs approval first. */
export async function changeOwnEmail(form: FormData): Promise<FormState> {
  const staff = await requireStaff();
  const email = text(form, "email", 120).toLowerCase();
  if (!EMAIL_PATTERN.test(email)) return { error: "Check the email address." };
  if (email === staff.email) return { error: "That is already your email." };
  if (await isOverLimit(`email-change:${staff.id}`, 5)) return { error: TOO_MANY };
  if (await isEmailTaken(email)) return { error: EMAIL_TAKEN };

  if (staff.role !== "super-admin") {
    await requestEmailChange(staff.id, email, text(form, "reason", 300));
    revalidatePath("/portal/account");
    return { notice: "Request sent. You'll get an email when it's decided." };
  }
  try {
    await transaction(async (client) => {
      const token = await createEmailLink(client, staff.id, email, INVITE_HOURS);
      await deliverEmail(confirmEmailEmail(staff.name, email, token));
    });
  } catch (error) {
    console.error("Confirmation email not sent:", error);
    return { error: "The email could not be sent. Please try again." };
  }
  revalidatePath("/portal/account");
  return { notice: `Open the link sent to ${email} to finish the change.` };
}

export async function updateOwnPassword(form: FormData): Promise<FormState> {
  const staff = await requireStaff();
  const problem = passwordProblem(form);
  if (problem) return { error: problem };
  if (await isOverLimit(`own-password:${staff.id}`, 10)) return { error: TOO_MANY };
  const current = rawText(form, "current").slice(0, MAX_PASSWORD_LENGTH);
  const session = await currentSessionHash();
  if (!(await changeOwnPassword(staff.id, current, rawText(form, "password"), session)))
    return { error: "Your current password isn't right." };
  return { notice: "Password changed. Your other devices were signed out." };
}

/** Needs a click rather than just opening the link, because some email apps open links to scan them. */
export async function confirmEmail(_: FormState, form: FormData): Promise<FormState> {
  if (await isOverLimit(`confirm-email:${visitorAddress(await headers())}`, 20))
    return { error: TOO_MANY };
  let change;
  try {
    change = await confirmEmailWithLink(text(form, "token", 100));
  } catch (error) {
    if (isUniqueViolation(error)) return { error: EMAIL_TAKEN };
    throw error;
  }
  if (!change) return { error: "This link has expired or was already used. Ask for a new one." };
  const { name, oldEmail, newEmail } = change;
  after(() =>
    deliverEmail(emailChangedEmail(name, oldEmail, newEmail)).catch((error) =>
      console.error("Email change notice not sent:", error)
    )
  );
  return { notice: `Done. Sign in with ${newEmail} from now on.` };
}
