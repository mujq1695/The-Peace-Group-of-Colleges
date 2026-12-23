import { NextResponse } from "next/server";
import { getCampusBySlug } from "@/data/campuses";
import { EMAIL_PATTERN, localPhone, normalizePhone } from "@/lib/applications/validation";
import { readContactValues, validateContact } from "@/lib/contact/validation";
import { isEmailConfigured, sendEmail } from "@/lib/email/send";
import { renderEmail } from "@/lib/email/template";
import { isFlooding, tooManyRequests } from "@/lib/rateLimit";
import { readFormBody } from "@/lib/readFormBody";
import { CONTACT_EMAIL } from "@/lib/site";

/** Per visitor in 15 minutes. */
const MAX_MESSAGES = 10;

export async function POST(request: Request) {
  const result = await readFormBody(request);
  if ("response" in result) return result.response;

  const values = readContactValues(result.body);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  if (await isFlooding("contact", request.headers, MAX_MESSAGES)) return tooManyRequests();

  if (!isEmailConfigured() && process.env.NODE_ENV !== "production") {
    console.info("[dev] Contact message (not sent)");
    return NextResponse.json({ ok: true });
  }

  // Goes to the chosen campus with a copy to the head office, or only there when none was picked.
  const campus = getCampusBySlug(values.campus);
  const name = values.name.replace(/\s+/g, " ").trim();
  const email = values.email.trim();

  try {
    await sendEmail({
      to: campus?.contact.email ?? CONTACT_EMAIL,
      cc: campus?.contact.email && CONTACT_EMAIL,
      replyTo: EMAIL_PATTERN.test(email) ? email : undefined,
      subject: `Website message from ${name}`,
      ...renderEmail({
        eyebrow: "Website enquiry",
        title: "New Message Received",
        preview: `${name}: ${values.message.trim().slice(0, 80)}`,
        intro: [`${name} sent this message through the contact form on the website.`],
        quote: values.message.trim(),
        sections: [
          {
            heading: "Sender",
            rows: [
              ["Name", name],
              ["Phone", localPhone(normalizePhone(values.phone) ?? "")],
              ["Email", email],
              ["Campus", campus?.name ?? "Not chosen"],
            ],
          },
        ],
      }),
    });
  } catch (error) {
    console.error("Contact message not sent:", error);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
