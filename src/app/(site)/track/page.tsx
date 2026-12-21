import type { Metadata } from "next";
import { Suspense } from "react";
import TrackApplication from "@/components/track/TrackApplication";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ADMISSIONS_PHONE } from "@/data/admissions";

export const metadata: Metadata = {
  title: "Track My Application",
  description:
    "Check the status of an admission application to The PEACE Group of Schools & Colleges with your reference number and mobile number.",
};

export default function TrackPage() {
  return (
    <div className="flex flex-col">
      <section className="on-dark bg-navy pb-40 pt-14 md:pt-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Admissions"
            title="Track My Application"
            description="Enter your reference number and the mobile number you applied with. No account needed."
            light
          />
        </Container>
      </section>
      <section className="bg-background pb-16 md:pb-24">
        <Container className="-mt-24">
          <Suspense fallback={<div className="min-h-[420px]" />}>
            <TrackApplication />
          </Suspense>
          <noscript>
            <p className="mt-6 text-center">
              This page needs JavaScript. To ask about an application, call {ADMISSIONS_PHONE}.
            </p>
          </noscript>
        </Container>
      </section>
    </div>
  );
}
