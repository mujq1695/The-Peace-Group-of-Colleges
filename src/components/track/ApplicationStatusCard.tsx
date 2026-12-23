import { useState, type ReactNode } from "react";
import { PiCheckBold } from "react-icons/pi";
import Button from "@/components/ui/Button";
import GoldDivider from "@/components/ui/GoldDivider";
import PendingButton from "@/components/ui/PendingButton";
import { APPLICATION_STAGES, applicationStatuses } from "@/data/applicationStatus";
import { campuses } from "@/data/campuses";
import type { TrackedApplication } from "@/lib/applications/types";

const SECONDARY_BUTTON =
  "rounded-md border border-navy px-6 py-3 font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:border-border disabled:bg-transparent disabled:text-text-secondary";

export default function ApplicationStatusCard({
  application,
  busy,
  alert,
  onCancel,
  onBack,
}: {
  application: TrackedApplication;
  busy: boolean;
  alert: ReactNode;
  onCancel: () => void;
  onBack: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const status = applicationStatuses[application.status];
  const campus = campuses.find((item) => item.slug === application.campusSlug);
  const details = [
    ["Reference", application.reference],
    ["Student", application.studentName],
    ["Campus", campus?.name],
    ["Class", application.className],
    ["Session", application.session],
    ["Submitted on", application.submittedOn],
  ];

  return (
    <div className="flex flex-col gap-8 rounded-lg border border-border bg-white p-6 shadow-sm md:p-10">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-text-secondary">Application status</p>
        <h2 className="font-heading text-3xl font-bold text-navy">{status.label}</h2>
        <GoldDivider align="left" />
        <p className="text-text-secondary">{status.message}</p>
        {application.statusMessage && (
          <div className="border-l-4 border-gold bg-background p-4">
            <p className="text-sm font-semibold text-navy">Message from the campus</p>
            <p className="mt-1 whitespace-pre-line break-words text-charcoal">
              {application.statusMessage}
            </p>
          </div>
        )}
      </div>

      {status.stage !== undefined && (
        <ol className="flex flex-col gap-3 sm:flex-row sm:gap-2" aria-label="Application stages">
          {APPLICATION_STAGES.map((stage, index) => {
            const reached = index <= status.stage!;
            return (
              <li
                key={stage}
                aria-current={index === status.stage ? "step" : undefined}
                className={`flex flex-1 items-center gap-2 border-l-4 pl-3 text-sm sm:border-l-0 sm:border-t-4 sm:pl-0 sm:pt-3 ${
                  reached
                    ? "border-gold font-semibold text-navy"
                    : "border-border text-text-secondary"
                }`}
              >
                {reached && <PiCheckBold size={14} className="shrink-0" aria-hidden="true" />}
                {stage}
              </li>
            );
          })}
        </ol>
      )}

      <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-text-secondary">{label}</dt>
            <dd className="break-words font-semibold text-navy">{value}</dd>
          </div>
        ))}
      </dl>

      {campus && (
        <div className="border-t border-border pt-6">
          <h3 className="font-heading text-lg font-bold text-navy">Questions? Contact the campus</h3>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {campus.contact.phone.map((number) => (
              <a
                key={number}
                href={`tel:${number.replace(/[^0-9+]/g, "")}`}
                className="font-semibold text-navy hover:text-accent"
              >
                {number}
              </a>
            ))}
            {campus.contact.email && (
              <a
                href={`mailto:${campus.contact.email}`}
                className="break-all font-semibold text-navy hover:text-accent"
              >
                {campus.contact.email}
              </a>
            )}
          </p>
        </div>
      )}

      {alert}

      {application.canCancel && confirming ? (
        <div className="flex flex-col gap-4 rounded-md border border-red bg-red/5 p-5">
          <p className="text-sm text-charcoal">
            Cancel the application for <strong>{application.studentName}</strong>? This can&apos;t
            be undone, but you can apply again.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <PendingButton
              onClick={onCancel}
              loading={busy}
              loadingLabel="Cancelling..."
              className="rounded-md bg-red px-6 py-3 font-semibold text-white disabled:bg-border disabled:text-text-secondary"
            >
              Yes, Cancel It
            </PendingButton>
            <button
              type="button"
              autoFocus
              onClick={() => setConfirming(false)}
              disabled={busy}
              className={SECONDARY_BUTTON}
            >
              Keep Application
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <button type="button" onClick={onBack} className={SECONDARY_BUTTON}>
            Check Another
          </button>
          {application.canCancel ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="px-2 py-3 text-sm font-semibold text-red underline underline-offset-4 sm:ml-auto"
            >
              Cancel this application
            </button>
          ) : (
            application.status === "cancelled" && <Button href="/apply">Apply Again</Button>
          )}
        </div>
      )}
    </div>
  );
}
