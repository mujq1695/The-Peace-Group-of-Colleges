import nodemailer from "nodemailer";
import { LOGO_PNG_BASE64 } from "@/lib/email/logo";
import { LOGO_CID } from "@/lib/email/template";
import { SITE_NAME } from "@/lib/site";

export type EmailMessage = {
  to: string;
  /** Head office copy. */
  cc?: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

export const isEmailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

/**
 * Sends one email through the SMTP account in the environment (see docs/deployment.md).
 * Defaults to Google's server because the school's email runs on Google Workspace; any other
 * provider works by changing the variables. Throws when the message is not accepted.
 *
 * With EMAIL_TEST_TO set, everything goes to that address instead, so campuses and parents never
 * receive test messages.
 */
export async function sendEmail({
  to,
  cc,
  subject,
  replyTo,
  ...content
}: EmailMessage): Promise<void> {
  const user = process.env.SMTP_USER;
  const port = Number(process.env.SMTP_PORT || 465);
  const testTo = process.env.EMAIL_TEST_TO;

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const intended = [to, cc].filter(Boolean).join(" + ");
  const info = await transport.sendMail({
    from: { name: SITE_NAME, address: process.env.EMAIL_FROM || user || "" },
    to: testTo || to,
    cc: testTo ? undefined : cc,
    subject: testTo ? `[Test, for ${intended}] ${subject}` : subject,
    replyTo,
    ...content,
    attachments: [
      {
        filename: "peace-logo.png",
        content: LOGO_PNG_BASE64,
        encoding: "base64",
        cid: LOGO_CID,
        contentDisposition: "inline",
      },
    ],
  });
  // One of several addresses can be refused while the others go through.
  if (info.rejected.length > 0) console.error("Email address refused:", info.rejected);
}

/** Like `sendEmail`, but while developing without a mailbox the message is only logged. */
export async function deliverEmail(message: EmailMessage): Promise<void> {
  if (isEmailConfigured()) return sendEmail(message);
  if (process.env.NODE_ENV === "production") throw new Error("SMTP_USER and SMTP_PASS are not set.");
  console.info(`[dev] Not sent: ${message.subject}`);
}
