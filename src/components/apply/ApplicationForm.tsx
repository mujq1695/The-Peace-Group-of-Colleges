"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  PiBooks,
  PiBuildings,
  PiClipboardText,
  PiStudent,
  PiUsers,
  PiWarningCircle,
} from "react-icons/pi";
import ApplicationSuccess from "@/components/apply/ApplicationSuccess";
import StepFields from "@/components/apply/StepFields";
import StepProgress from "@/components/apply/StepProgress";
import Button from "@/components/ui/Button";
import GoldDivider from "@/components/ui/GoldDivider";
import { ADMISSIONS_PHONE } from "@/data/admissions";
import { applicationStatuses } from "@/data/applicationStatus";
import { campuses } from "@/data/campuses";
import type {
  ApplicationErrors,
  ApplicationField,
  ApplicationStatus,
  ApplicationValues,
} from "@/lib/applications/types";
import {
  STEP_FIELDS,
  readApplicationValues,
  validateApplication,
} from "@/lib/applications/validation";
import { jsonPost, useRequest } from "@/lib/useRequest";

// Kept in sessionStorage so a refresh doesn't lose the form, and gone once the tab is closed:
// these are children's details, and phones and computers are often shared.
const DRAFT_KEY = "peace-application-draft";

// Longer than usual: the server also emails the campus and the family before it answers.
const SUBMIT_SECONDS = 45;

const STEPS = [
  {
    label: "Student",
    title: "Tell us about the student",
    intro: "Every PEACE success story starts with a name. Let's begin with theirs.",
    Icon: PiStudent,
  },
  {
    label: "Campus & class",
    title: "Choose a campus and class",
    intro: `${campuses.length} campuses, one standard of education. Pick the one that suits your family.`,
    Icon: PiBuildings,
  },
  {
    label: "Education",
    title: "Previous education",
    intro: "Wherever they are starting from, this helps us support them from day one.",
    Icon: PiBooks,
  },
  {
    label: "Parent & contact",
    title: "Parent or guardian",
    intro: "You're our partner in their education. How can the campus reach you?",
    Icon: PiUsers,
  },
  {
    label: "Review",
    title: "Review and submit",
    intro: "One last look. Check the details, then take the first step to PEACE.",
    Icon: PiClipboardText,
  },
];
const LAST_STEP = STEPS.length - 1;

type Draft = { values: ApplicationValues; step: number };

function loadDraft(): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
    const step = Number.isInteger(saved?.step) ? Math.min(Math.max(saved.step, 0), LAST_STEP) : 0;
    return { values: readApplicationValues(saved?.values), step };
  } catch {
    return { values: readApplicationValues(null), step: 0 };
  }
}

function duplicateMessage(campusSlug: string, status: ApplicationStatus) {
  const campus = campuses.find((item) => item.slug === campusSlug);
  return (
    <>
      This student already has an active application with {campus?.name} (status:{" "}
      {applicationStatuses[status].label}). To apply elsewhere,{" "}
      <Link href="/track" className="font-semibold text-navy underline">
        open that application
      </Link>{" "}
      and cancel it first. If you don&apos;t have its reference number, call{" "}
      {campus?.contact.phone[0]}.
    </>
  );
}

// Rendered in the browser only (see ApplicationFormLoader), so reading storage here is safe.
export default function ApplicationForm() {
  const campusParam = useSearchParams().get("campus");
  const [draft, setDraft] = useState<Draft>(() => {
    const saved = loadDraft();
    // "Apply to This Campus" links here with ?campus=<slug>.
    if (campusParam && campuses.some((campus) => campus.slug === campusParam)) {
      saved.values.campusSlug = campusParam;
    }
    return saved;
  });
  const { values, step } = draft;

  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [focusField, setFocusField] = useState<{ name: ApplicationField } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<ReactNode>(null);
  const [submitted, setSubmitted] = useState<{ reference: string; trackable: boolean } | null>(
    null
  );
  const request = useRequest();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const shownStep = useRef(step);

  useEffect(() => {
    try {
      if (submitted) sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Storage blocked or full: the form still works, it just won't survive a refresh.
    }
  }, [draft, submitted]);

  // Move to the new step's heading, for screen readers and for small screens.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  useEffect(() => {
    if (focusField) document.getElementById(focusField.name)?.focus();
  }, [focusField]);

  function setValue(name: ApplicationField, value: string) {
    setDraft((current) => ({ ...current, values: { ...current.values, [name]: value } }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function goTo(next: number) {
    setErrors({});
    setSubmitError(null);
    setDraft((current) => ({ ...current, step: next }));
  }

  /** Opens the first step that has an error and focuses the field. */
  function showErrors(found: ApplicationErrors) {
    const target = STEP_FIELDS.findIndex((fields) => fields.some((name) => found[name]));
    const name = STEP_FIELDS[target]?.find((item) => found[item]);
    if (!name) return;
    setErrors(found);
    setDraft((current) => ({ ...current, step: target }));
    setFocusField({ name });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    const found = validateApplication(values, new Date(), step === LAST_STEP ? undefined : step);
    if (Object.keys(found).length > 0) return showErrors(found);
    if (step < LAST_STEP) return goTo(step + 1);

    setSubmitting(true);
    try {
      const result = await request(
        "/api/applications",
        jsonPost({ ...values, website: honeypotRef.current?.value }),
        (response) => response.json(),
        SUBMIT_SECONDS
      );
      if (result.ok && result.reference) setSubmitted(result);
      else if (result.error === "duplicate")
        setSubmitError(duplicateMessage(result.campusSlug, result.status));
      else if (result.errors) showErrors(result.errors);
      else if (result.error === "too-many")
        setSubmitError(
          "Too many applications were sent from this connection. Your answers are still here, so please wait 15 minutes and try again."
        );
      else throw new Error(result.error);
    } catch {
      const campus = campuses.find((item) => item.slug === values.campusSlug);
      setSubmitError(
        `We couldn't confirm your application was submitted. Your answers are still here, so please try again in a few minutes, or call the campus on ${campus?.contact.phone[0] ?? ADMISSIONS_PHONE}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <ApplicationSuccess
        reference={submitted.reference}
        trackable={submitted.trackable}
        studentName={values.studentName}
        campus={campuses.find((campus) => campus.slug === values.campusSlug)}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-white shadow-sm lg:grid-cols-[280px_1fr]">
      <StepProgress steps={STEPS} current={step} disabled={submitting} onSelect={goTo} />

      <form onSubmit={handleSubmit} noValidate className="flex min-w-0 flex-col gap-8 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-60 font-heading text-2xl font-bold text-navy md:text-3xl lg:scroll-mt-44"
          >
            {STEPS[step].title}
          </h2>
          <GoldDivider align="left" />
          <p className="text-text-secondary">{STEPS[step].intro}</p>
        </div>

        <StepFields
          step={step}
          values={values}
          errors={errors}
          setValue={setValue}
          onEdit={goTo}
        />

        {/* Spam trap: hidden from people and screen readers, so only bots fill it in. */}
        <div className="hidden" aria-hidden="true">
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div role="alert" className="empty:hidden">
          {submitError && (
            <p className="flex items-start gap-2 rounded-md border border-red bg-red/5 p-4 text-sm text-charcoal">
              <PiWarningCircle size={20} className="shrink-0 text-red" aria-hidden="true" />
              <span>{submitError}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row">
          {step > 0 && (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              disabled={submitting}
              className="rounded-md border border-navy px-6 py-3 font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:border-border disabled:bg-transparent disabled:text-text-secondary"
            >
              Back
            </button>
          )}
          <Button
            type="submit"
            loading={submitting}
            loadingLabel="Submitting..."
            className="sm:ml-auto"
          >
            {step < LAST_STEP ? "Continue" : "Submit Application"}
          </Button>
        </div>
      </form>
    </div>
  );
}
