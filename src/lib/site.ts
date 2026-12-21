export const SITE_URL = "https://thepeace.edu.pk";
export const SITE_NAME = "The PEACE Group of Schools & Colleges";
export const CONTACT_EMAIL = "info@thepeace.edu.pk";
export const CONTACT_PHONE = "0342-3131444";
export const HEAD_OFFICE_ADDRESS = "Mehtab Abbasi Road, Mirpur, Abbottabad, KP";

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/thepeacegroup.officials",
  "https://www.instagram.com/thepeacegroup.officials/",
  "https://www.youtube.com/channel/UCt4I1SA6v5WMyNTTZ4SrtIQ",
];

/** A full link for emails. On Vercel it uses the live domain, before and after the domain moves. */
export function publicUrl(path: string): string {
  if (process.env.NODE_ENV !== "production") return `http://localhost:3000${path}`;
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return `${host ? `https://${host}` : SITE_URL}${path}`;
}
