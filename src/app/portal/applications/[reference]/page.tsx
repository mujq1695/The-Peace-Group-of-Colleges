import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import EmptyState from "@/components/portal/EmptyState";
import StatusBadge from "@/components/portal/StatusBadge";
import StatusForm from "@/components/portal/StatusForm";
import LogoLoader from "@/components/ui/LogoLoader";
import { applicationStatuses } from "@/data/applicationStatus";
import { getCampusBySlug } from "@/data/campuses";
import { applicationSections, formatDateTime } from "@/lib/applications/format";
import { getApplication } from "@/lib/applications/store";
import { localPhone } from "@/lib/applications/validation";
import { requireStaff } from "@/lib/portal/session";

export const metadata: Metadata = { title: "Application" };

type Props = PageProps<"/portal/applications/[reference]">;

const CARD = "rounded-lg border border-border bg-white p-5 md:p-6";
const CONTACT_LINK =
  "rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white";

async function Application({ params }: Pick<Props, "params">) {
  const staff = await requireStaff();
  const found = await getApplication(staff, decodeURIComponent((await params).reference));
  if (!found) {
    return (
      <EmptyState>
        <p>This application doesn&apos;t exist, or it belongs to another campus.</p>
      </EmptyState>
    );
  }

  const { record, events } = found;
  const { guardian } = record;
  const campusName = getCampusBySlug(record.campusSlug)?.name ?? record.campusSlug;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="min-w-0">
          <h1 className="break-words font-heading text-3xl font-bold text-navy">
            {record.student.name}
          </h1>
          <p className="mt-1 text-text-secondary">{record.reference}</p>
        </div>
        <StatusBadge status={record.status} />
        <div className="flex flex-wrap gap-3 lg:ml-auto">
          <a href={`tel:${guardian.phone}`} className={CONTACT_LINK}>
            Call {localPhone(guardian.phone)}
          </a>
          <a
            href={`https://wa.me/${guardian.phone.slice(1)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={CONTACT_LINK}
          >
            WhatsApp
          </a>
          {guardian.email && (
            <a
              href={`mailto:${guardian.email}?subject=${encodeURIComponent(`Application ${record.reference}`)}`}
              className={CONTACT_LINK}
            >
              Email
            </a>
          )}
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <div className="flex min-w-0 flex-col gap-6">
          {applicationSections(record, campusName).map((section) => (
            <section key={section.heading} className={CARD}>
              <h2 className="font-heading text-xl font-bold text-navy">{section.heading}</h2>
              <span className="mt-2 block h-0.5 w-8 bg-accent" />
              <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {section.rows.map(
                  ([label, value]) =>
                    value && (
                      <div key={label} className="min-w-0">
                        <dt className="text-sm text-text-secondary">{label}</dt>
                        <dd className="whitespace-pre-line break-words font-semibold text-charcoal">
                          {value}
                        </dd>
                      </div>
                    )
                )}
              </dl>
            </section>
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <section className={CARD}>
            <h2 className="font-heading text-xl font-bold text-navy">Update status</h2>
            {record.status === "cancelled" ? (
              <p className="mt-3 text-sm text-text-secondary">
                This application was cancelled and can&apos;t be reopened. The family can submit a
                new one.
              </p>
            ) : (
              <StatusForm
                reference={record.reference}
                status={record.status}
                hasEmail={Boolean(guardian.email)}
              />
            )}
          </section>

          <section className={CARD}>
            <h2 className="font-heading text-xl font-bold text-navy">History</h2>
            <ol className="mt-4 flex flex-col gap-5">
              {events.toReversed().map((event) => (
                <li key={`${event.at}-${event.status}`} className="border-l-2 border-accent pl-4">
                  <p className="font-semibold text-navy">
                    {applicationStatuses[event.status].label}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {event.staffName ?? "Family, on the website"}, {formatDateTime(event.at)}
                  </p>
                  {event.message && (
                    <p className="mt-2 whitespace-pre-line break-words text-sm">
                      <strong>Told the family:</strong> {event.message}
                    </p>
                  )}
                  {event.note && (
                    <p className="mt-2 whitespace-pre-line break-words text-sm">
                      <strong>Staff note:</strong> {event.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ApplicationPage({ params }: Props) {
  return (
    <div className="flex flex-col gap-5">
      <Link
        href="/portal"
        className="self-start text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
      >
        All applications
      </Link>
      <Suspense fallback={<LogoLoader />}>
        <Application params={params} />
      </Suspense>
    </div>
  );
}
