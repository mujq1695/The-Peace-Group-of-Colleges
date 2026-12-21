import { renderEmail } from "@/lib/email/template";
import type { EmailMessage } from "@/lib/email/send";
import { publicUrl } from "@/lib/site";

export const INVITE_HOURS = 72;
export const RESET_HOURS = 1;

/** The link for choosing a password, for a new account or a forgotten password. */
export function passwordLinkEmail(
  to: { name: string; email: string },
  token: string,
  isNew: boolean
): EmailMessage {
  return {
    to: to.email,
    subject: isNew
      ? "Set up your PEACE staff portal account"
      : "Reset your PEACE staff portal password",
    ...renderEmail({
      eyebrow: "Staff Portal",
      title: isNew ? "Your Staff Portal Account" : "Reset Your Password",
      preview: "Choose a password for the staff portal.",
      intro: [
        `Dear ${to.name},`,
        isNew
          ? "An account has been created for you on the PEACE staff portal, where admission applications are handled. Choose a password to start using it."
          : "A new password was requested for your staff portal account. Use the button below to choose one.",
      ],
      button: {
        label: "Choose a Password",
        href: publicUrl(`/portal/set-password?token=${token}`),
      },
      outro: [
        `The link works once, for ${isNew ? `${INVITE_HOURS / 24} days` : "one hour"}. Never share it.`,
        "If you weren't expecting this email, you can ignore it.",
      ],
    }),
  };
}

/** Asks the owner of a new address to confirm it before it becomes the sign-in email. */
export function confirmEmailEmail(name: string, newEmail: string, token: string): EmailMessage {
  return {
    to: newEmail,
    subject: "Confirm your new PEACE staff portal email",
    ...renderEmail({
      eyebrow: "Staff Portal",
      title: "Confirm Your New Email",
      preview: "Confirm this address to use it for the staff portal.",
      intro: [
        `Dear ${name},`,
        "This address will become your sign-in email for the PEACE staff portal once you confirm it. Your password stays the same.",
      ],
      highlight: { label: "New sign-in email", value: newEmail },
      button: { label: "Confirm Email", href: publicUrl(`/portal/confirm-email?token=${token}`) },
      outro: [
        `The link works once, for ${INVITE_HOURS / 24} days. Until then, keep signing in with your old email.`,
        "If you weren't expecting this email, you can ignore it.",
      ],
    }),
  };
}

/** Warns the old address, in case the change wasn't the owner's doing. */
export function emailChangedEmail(name: string, oldEmail: string, newEmail: string): EmailMessage {
  return {
    to: oldEmail,
    subject: "Your PEACE staff portal email was changed",
    ...renderEmail({
      eyebrow: "Staff Portal",
      title: "Your Sign-In Email Changed",
      preview: "Your staff portal sign-in email was changed.",
      intro: [
        `Dear ${name},`,
        `Your sign-in email for the PEACE staff portal is now ${newEmail}. This address no longer works for signing in.`,
        "If you didn't expect this, tell your campus admin or the head office straight away.",
      ],
    }),
  };
}

export function emailRequestRejectedEmail(request: {
  name: string;
  email: string;
  newEmail: string;
}): EmailMessage {
  return {
    to: request.email,
    subject: "Your email change request was not approved",
    ...renderEmail({
      eyebrow: "Staff Portal",
      title: "Request Not Approved",
      preview: "Your staff portal email stays the same.",
      intro: [
        `Dear ${request.name},`,
        `Your request to change your sign-in email to ${request.newEmail} was not approved. Keep signing in with ${request.email}.`,
        "Speak to your campus admin or the head office if you have questions.",
      ],
    }),
  };
}
