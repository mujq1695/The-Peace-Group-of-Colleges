"use client";

import dynamic from "next/dynamic";

// The form restores a saved draft from sessionStorage, so it only renders in the browser.
const ApplicationForm = dynamic(() => import("@/components/apply/ApplicationForm"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[640px] items-center justify-center rounded-lg border border-border bg-white text-text-secondary">
      Loading the application form...
    </div>
  ),
});

export default function ApplicationFormLoader() {
  return <ApplicationForm />;
}
