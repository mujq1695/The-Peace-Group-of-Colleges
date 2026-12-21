import { getCampusBySlug } from "@/data/campuses";
import { campusEmail, cancellationEmail, guardianEmail } from "@/lib/applications/emails";
import { cancelApplication, saveApplication } from "@/lib/applications/store";
import type { ApplicationRecord } from "@/lib/applications/types";
import { isDatabaseConfigured, transaction } from "@/lib/db";
import { deliverEmail } from "@/lib/email/send";

type Delivery =
  | { result: "delivered"; trackable: boolean }
  | { result: "duplicate"; existing: ApplicationRecord }
  | { result: "failed" };

/**
 * Hands a finished application to the school. It is saved only if the campus email also goes out:
 * until staff have the portal, that email is how they find out, so the family must never be told
 * "received" about something nobody will see.
 *
 * The family's confirmation is a courtesy, so a problem with it (a mistyped address, for example)
 * is only logged. Without DATABASE_URL, applications are emailed but can't be tracked.
 */
export async function deliverApplication(record: ApplicationRecord): Promise<Delivery> {
  const campus = getCampusBySlug(record.campusSlug);
  if (!campus) return { result: "failed" };
  const trackable = isDatabaseConfigured();

  try {
    if (trackable) {
      const existing = await transaction(async (client) => {
        const active = await saveApplication(client, record);
        if (!active) await deliverEmail(campusEmail(record, campus));
        return active;
      });
      if (existing) return { result: "duplicate", existing };
    } else {
      console.warn(`Application ${record.reference} is not saved: DATABASE_URL is not set.`);
      await deliverEmail(campusEmail(record, campus));
    }
  } catch (error) {
    console.error(`Application ${record.reference} not delivered:`, error);
    return { result: "failed" };
  }

  if (record.guardian.email) {
    try {
      await deliverEmail(guardianEmail(record, campus, record.guardian.email, trackable));
    } catch (error) {
      console.error(`Confirmation for ${record.reference} not sent:`, error);
    }
  }
  return { result: "delivered", trackable };
}

/** Cancels for the family and tells the campus. Like a submission, it needs both to succeed. */
export async function withdrawApplication(
  reference: string,
  phone: string
): Promise<ApplicationRecord | null> {
  return transaction(async (client) => {
    const record = await cancelApplication(client, reference, phone);
    const campus = record && getCampusBySlug(record.campusSlug);
    if (campus) await deliverEmail(cancellationEmail(record, campus));
    return record;
  });
}
