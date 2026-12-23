"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { PiWarningCircle } from "react-icons/pi";
import { TextField } from "@/components/forms/fields";
import ApplicationStatusCard from "@/components/track/ApplicationStatusCard";
import Button from "@/components/ui/Button";
import { ADMISSIONS_PHONE } from "@/data/admissions";
import type { TrackedApplication } from "@/lib/applications/types";
import { normalizeMobile, normalizeReference } from "@/lib/applications/validation";
import { jsonPost, useRequest } from "@/lib/useRequest";

const MESSAGES: Record<string, string> = {
  "not-found":
    "No application matches that reference and mobile number. Check both, and use the mobile number entered on the form.",
  "too-many": "Too many attempts. Please wait 15 minutes and try again.",
};
const UNAVAILABLE = `Tracking isn't available right now. Please try again later, or call ${ADMISSIONS_PHONE}.`;

export default function TrackApplication() {
  // The confirmation email links here with the reference filled in.
  const [reference, setReference] = useState(useSearchParams().get("reference") ?? "");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ reference?: string; phone?: string }>({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const [application, setApplication] = useState<TrackedApplication | null>(null);
  const request = useRequest();
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (application) resultRef.current?.focus();
  }, [application]);

  async function send(action: "track" | "cancel") {
    if (busy) return;
    setBusy(true);
    setFailure("");
    try {
      const result = await request(
        `/api/applications/${action}`,
        jsonPost({ reference, phone }),
        (response) => response.json()
      );
      if (result.application) setApplication(result.application);
      else if (action === "cancel" && result.error !== "too-many")
        setFailure("The application could not be cancelled. Please call the campus.");
      else setFailure(MESSAGES[result.error] ?? UNAVAILABLE);
    } catch {
      setFailure(
        action === "cancel"
          ? "We couldn't confirm the application was cancelled. Check its status again in a minute, or call the campus."
          : UNAVAILABLE
      );
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = {
      reference: normalizeReference(reference)
        ? undefined
        : "Enter the full reference, like PG-2026-ABC234.",
      phone: normalizeMobile(phone) ? undefined : "Enter a mobile number like 0342-3131444.",
    };
    setErrors(found);
    const first = found.reference ? "reference" : found.phone ? "phone" : null;
    if (first) return document.getElementById(first)?.focus();
    void send("track");
  }

  const alert = (
    <div role="alert" className="empty:hidden">
      {failure && (
        <p className="flex items-start gap-2 rounded-md border border-red bg-red/5 p-4 text-sm text-charcoal">
          <PiWarningCircle size={20} className="shrink-0 text-red" aria-hidden="true" />
          {failure}
        </p>
      )}
    </div>
  );

  if (application) {
    return (
      <div ref={resultRef} tabIndex={-1} className="mx-auto max-w-3xl scroll-mt-44 outline-none">
        <ApplicationStatusCard
          application={application}
          busy={busy}
          alert={alert}
          onCancel={() => send("cancel")}
          onBack={() => {
            setApplication(null);
            setFailure("");
          }}
        />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto flex max-w-xl flex-col gap-6 rounded-lg border border-border bg-white p-6 shadow-sm md:p-10"
    >
      <TextField
        name="reference"
        label="Reference number"
        value={reference}
        onChange={(value) => {
          setReference(value);
          setErrors((current) => ({ ...current, reference: undefined }));
        }}
        error={errors.reference}
        hint="You received it when you applied. It starts with PG."
        placeholder="PG-2026-ABC234"
        maxLength={30}
      />
      <TextField
        name="phone"
        label="Mobile number"
        type="tel"
        autoComplete="tel"
        value={phone}
        onChange={(value) => {
          setPhone(value);
          setErrors((current) => ({ ...current, phone: undefined }));
        }}
        error={errors.phone}
        hint="The parent or guardian's number from the application."
        placeholder="0342-3131444"
        maxLength={30}
      />
      {alert}
      <Button type="submit" loading={busy} loadingLabel="Checking...">
        Check Status
      </Button>
      <p className="text-sm text-text-secondary">
        Lost your reference number? Call the campus you applied to and they will find it for you.
      </p>
    </form>
  );
}
