"use client";

import dynamic from "next/dynamic";
import LogoLoader from "@/components/ui/LogoLoader";

// The form restores a saved draft from sessionStorage, so it only renders in the browser.
const ApplicationForm = dynamic(() => import("@/components/apply/ApplicationForm"), {
  ssr: false,
  loading: () => (
    <div className="rounded-lg border border-border bg-white">
      <LogoLoader label="Loading the application form" className="min-h-[640px]" />
    </div>
  ),
});

export default function ApplicationFormLoader() {
  return <ApplicationForm />;
}
