import { getCampusBySlug } from "@/data/campuses";
import { campusEmail, guardianEmail } from "@/lib/applications/emails";
import type { ApplicationRecord } from "@/lib/applications/types";
import { isEmailConfigured, sendEmail } from "@/lib/email/send";

/**
 * Hands a finished application to the school. Returns false when it could not be delivered, so
 * the family is never told "received" about something nobody will see.
 *
 * The campus email is the delivery; the family's confirmation is a courtesy, so a problem with it
 * (a mistyped address, for example) is only logged.
 *
 * Next step: the database. Check `duplicateKey` against active applications and save the record
 * here, before the emails. The form and API route stay as they are.
 */
export async function deliverApplication(record: ApplicationRecord): Promise<boolean> {
  if (!isEmailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[dev] Application ${record.reference} for ${record.campusSlug} (not sent)`);
      return true;
    }
    console.error("Application not delivered: SMTP_USER and SMTP_PASS are not set.");
    return false;
  }

  const campus = getCampusBySlug(record.campusSlug);
  if (!campus) return false;

  try {
    await sendEmail(campusEmail(record, campus));
  } catch (error) {
    console.error(`Application ${record.reference} not delivered:`, error);
    return false;
  }

  if (record.guardian.email) {
    try {
      await sendEmail(guardianEmail(record, campus, record.guardian.email));
    } catch (error) {
      console.error(`Confirmation for ${record.reference} not sent:`, error);
    }
  }
  return true;
}
