import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  HEAD_OFFICE_ADDRESS,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";

export type EmailRow = [label: string, value: string | undefined];
export type EmailSection = { heading: string; rows: EmailRow[] };

type EmailContent = {
  /** Small gold line above the title. */
  eyebrow: string;
  title: string;
  /** The grey preview text inboxes show after the subject. */
  preview: string;
  intro: string[];
  /** One value shown large in a box, such as the reference number. */
  highlight?: { label: string; value: string };
  /** A quoted message, with its line breaks kept. */
  quote?: string;
  sections?: EmailSection[];
  steps?: { heading: string; items: string[] };
  button?: { label: string; href: string };
  outro?: string[];
};

/** The badge's content id; `sendEmail` attaches the image under it. */
export const LOGO_CID = "peace-logo";

// The website's colours and fonts (docs/design.md). Email apps that block web fonts, Gmail among
// them, use the next font in the list.
const NAVY = "#1F337E";
const NAVY_DARK = "#131F4C";
const GOLD = "#FDC520";
const GOLD_DARK = "#8A6C08";
const RED = "#D32D2F";
const BACKGROUND = "#F8F7F4";
const CHARCOAL = "#1A1A1A";
const GREY = "#5A5A5A";
const BORDER = "#E5E2DC";
const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif";
const SANS = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=Playfair+Display:wght@700&amp;display=swap";

const SOCIAL_LABELS = ["Facebook", "Instagram", "YouTube"];

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ENTITIES[char]);
const multiline = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

const paragraph = (value: string) =>
  `<p style="margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:1.65;color:${CHARCOAL}">${multiline(value)}</p>`;

const heading = (value: string) =>
  `<h2 style="margin:28px 0 0;font-family:${SERIF};font-size:19px;line-height:1.3;font-weight:700;color:${NAVY}">${escapeHtml(value)}</h2>
   <div style="width:32px;height:2px;margin:8px 0 12px;background:${GOLD};font-size:0;line-height:0">&nbsp;</div>`;

const highlightBox = ({ label, value }: { label: string; value: string }) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr>
    <td align="center" style="padding:18px 16px;background:${BACKGROUND};border:1px solid ${GOLD};border-radius:6px">
      <div style="font-family:${SANS};font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:${GREY}">${escapeHtml(label)}</div>
      <div style="margin-top:6px;font-family:${SANS};font-size:22px;font-weight:700;letter-spacing:1px;white-space:nowrap;color:${NAVY}">${escapeHtml(value)}</div>
    </td>
  </tr></table>`;

const quoteBox = (value: string) =>
  `<div style="margin:8px 0 24px;padding:16px 20px;background:${BACKGROUND};border-left:3px solid ${GOLD};font-family:${SANS};font-size:16px;line-height:1.65;color:${CHARCOAL}">${multiline(value)}</div>`;

const rowsTable = (rows: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
    ${rows
      .map(
        ([label, value]) => `<tr>
      <td width="36%" style="padding:10px 12px 10px 0;border-bottom:1px solid ${BORDER};vertical-align:top;font-family:${SANS};font-size:14px;line-height:1.5;color:${GREY}">${escapeHtml(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid ${BORDER};vertical-align:top;font-family:${SANS};font-size:15px;line-height:1.5;font-weight:600;color:${CHARCOAL};word-break:break-word">${multiline(value)}</td>
    </tr>`
      )
      .join("")}
  </table>`;

const stepList = (items: string[]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${items
      .map(
        (item, index) => `<tr>
      <td width="40" style="padding:6px 0;vertical-align:top"><div style="width:26px;height:26px;border-radius:13px;background:${NAVY};font-family:${SANS};font-size:13px;line-height:26px;font-weight:700;text-align:center;color:${GOLD}">${index + 1}</div></td>
      <td style="padding:7px 0;vertical-align:top;font-family:${SANS};font-size:15px;line-height:1.6;color:${CHARCOAL}">${escapeHtml(item)}</td>
    </tr>`
      )
      .join("")}
  </table>`;

const buttonLink = ({ label, href }: { label: string; href: string }) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 12px"><tr>
    <td style="background:${GOLD};border-radius:6px"><a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 26px;font-family:${SANS};font-size:15px;font-weight:700;color:${NAVY};text-decoration:none">${escapeHtml(label)}</a></td>
  </tr></table>`;

const telHref = (phone: string) => `tel:${phone.replace(/[^0-9+]/g, "")}`;
const footerLink = (href: string, label: string) =>
  `<a href="${escapeHtml(href)}" style="color:#FFFFFF;text-decoration:underline">${escapeHtml(label)}</a>`;

const HEADER = `<tr><td align="center" style="padding:24px 24px 20px;background:#FFFFFF">
  <img src="cid:${LOGO_CID}" width="84" height="84" alt="" style="display:block;border:0">
  <div style="margin-top:10px;font-family:${SERIF};font-size:24px;line-height:1.2;font-weight:700;color:${NAVY}">The <span style="color:${RED}">PEACE</span> Group</div>
  <div style="margin-top:4px;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${GOLD_DARK}">Schools &amp; Colleges</div>
</td></tr>`;

const FOOTER = `<tr><td align="center" style="padding:28px 24px;background:${NAVY_DARK};font-family:${SANS};font-size:13px;line-height:1.8;color:#FFFFFF">
  <div style="font-family:${SERIF};font-size:16px;font-weight:700;color:${GOLD}">${escapeHtml(SITE_NAME)}</div>
  <div style="margin-top:8px">Head Office: ${escapeHtml(HEAD_OFFICE_ADDRESS)}</div>
  <div>${footerLink(telHref(CONTACT_PHONE), CONTACT_PHONE)} &nbsp;|&nbsp; ${footerLink(`mailto:${CONTACT_EMAIL}`, CONTACT_EMAIL)}</div>
  <div>${footerLink(SITE_URL, SITE_URL.replace("https://", ""))}</div>
  <div style="margin-top:8px">${SOCIAL_PROFILES.map((url, index) => footerLink(url, SOCIAL_LABELS[index])).join(" &nbsp;|&nbsp; ")}</div>
  <div style="margin-top:12px;font-family:${SERIF};font-style:italic;color:${GOLD}">PEACE Through Education</div>
</td></tr>`;

/** Builds the HTML and plain-text versions of an email. Rows without a value are left out. */
export function renderEmail({
  eyebrow,
  title,
  preview,
  intro,
  highlight,
  quote,
  sections = [],
  steps,
  button,
  outro = [],
}: EmailContent) {
  const filled = sections.map((section) => ({
    heading: section.heading,
    rows: section.rows.filter((row): row is [string, string] => Boolean(row[1])),
  }));

  const text = [
    title,
    ...intro,
    highlight && `${highlight.label}: ${highlight.value}`,
    quote,
    ...filled.map((section) =>
      [
        section.heading.toUpperCase(),
        ...section.rows.map(([label, value]) => `${label}: ${value}`),
      ].join("\n")
    ),
    steps &&
      [
        steps.heading.toUpperCase(),
        ...steps.items.map((item, index) => `${index + 1}. ${item}`),
      ].join("\n"),
    ...outro,
    [
      SITE_NAME,
      `Head Office: ${HEAD_OFFICE_ADDRESS}`,
      `${CONTACT_PHONE} | ${CONTACT_EMAIL}`,
      SITE_URL,
    ].join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");

  const body = [
    ...intro.map(paragraph),
    highlight && highlightBox(highlight),
    quote && quoteBox(quote),
    ...filled.map((section) => heading(section.heading) + rowsTable(section.rows)),
    steps && heading(steps.heading) + stepList(steps.items),
    button && buttonLink(button),
    outro.length > 0 && `<div style="height:20px"></div>${outro.map(paragraph).join("")}`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(title)}</title>
  <link href="${FONTS_URL}" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${BACKGROUND}">
  <div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BACKGROUND}"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFFFF;border:1px solid ${BORDER}">
      ${HEADER}
      <tr><td align="center" style="padding:26px 24px;background:${NAVY};border-top:3px solid ${GOLD}">
        <div style="font-family:${SANS};font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:600;color:${GOLD}">${escapeHtml(eyebrow)}</div>
        <h1 style="margin:8px 0 0;font-family:${SERIF};font-size:26px;line-height:1.3;font-weight:700;color:#FFFFFF">${escapeHtml(title)}</h1>
      </td></tr>
      <tr><td style="padding:30px 28px 28px">
${body}
      </td></tr>
      ${FOOTER}
    </table>
  </td></tr></table>
</body>
</html>`;

  return { text, html };
}
