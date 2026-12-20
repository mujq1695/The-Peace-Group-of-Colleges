import { useEffect, useRef } from "react";
import { PiSealCheckFill } from "react-icons/pi";
import Button from "@/components/ui/Button";
import CopyButton from "@/components/ui/CopyButton";
import GoldDivider from "@/components/ui/GoldDivider";
import type { Campus } from "@/lib/types";

export default function ApplicationSuccess({
  reference,
  trackable,
  studentName,
  campus,
}: {
  reference: string;
  trackable: boolean;
  studentName: string;
  campus?: Campus;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-lg border border-border bg-white px-6 py-12 text-center shadow-sm md:px-12">
      <span className="on-dark flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-navy">
        <PiSealCheckFill size={40} className="text-accent" aria-hidden="true" />
      </span>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-3xl font-bold text-navy md:text-4xl"
      >
        Application submitted
      </h2>
      <GoldDivider />
      <p className="text-text-secondary">
        Thank you for choosing PEACE for {studentName.trim()}. Please save this reference number and
        mention it whenever you contact us about the application.
      </p>
      <div className="flex items-center gap-3 rounded-md border border-accent/50 bg-background px-6 py-4">
        <span className="text-xl font-bold tracking-wider text-navy sm:text-2xl">{reference}</span>
        <CopyButton value={reference} label="reference number" />
      </div>

      {campus && (
        <div className="w-full border-t border-border pt-6">
          <h3 className="font-heading text-lg font-bold text-navy">What happens next</h3>
          <p className="mt-2 text-sm text-text-secondary">
            The {campus.name} office will contact you on the mobile number you gave. Keep the
            student&apos;s birth certificate, previous school record and recent photographs ready.
          </p>
          <p className="mt-4 text-sm text-text-secondary">
            Questions? Call{" "}
            <a
              href={`tel:${campus.contact.phone[0].replace(/[^0-9+]/g, "")}`}
              className="font-semibold text-navy hover:text-accent"
            >
              {campus.contact.phone[0]}
            </a>
          </p>
        </div>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        {trackable && <Button href={`/track?reference=${reference}`}>Track Application</Button>}
        <Button href="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
