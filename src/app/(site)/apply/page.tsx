import type { Metadata } from "next";
import Link from "next/link";
import ApplicationFormLoader from "@/components/apply/ApplicationFormLoader";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ADMISSIONS_PHONE, ADMISSION_SESSION } from "@/data/admissions";
import { campuses } from "@/data/campuses";

export const metadata: Metadata = {
  title: "Apply Online",
  description: `Apply for admission to The PEACE Group of Schools & Colleges, Session ${ADMISSION_SESSION}. Montessori to F.Sc across ${campuses.length} campuses.`,
};

export default function ApplyPage() {
  return (
    <div className="flex flex-col">
      <section className="on-dark bg-navy pb-40 pt-14 md:pt-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={`Admissions Open · Session ${ADMISSION_SESSION}`}
            title="Their Future Starts Here"
            description="Apply to any PEACE campus in five short steps, and join a family of learners that has been growing since 2001."
            light
          />
        </Container>
      </section>
      <section className="bg-background pb-16 md:pb-24">
        <Container className="-mt-24">
          <ApplicationFormLoader />
          <p className="mt-6 text-center text-sm text-text-secondary">
            Already applied?{" "}
            <Link href="/track" className="font-semibold text-navy underline hover:text-accent">
              Track your application
            </Link>
          </p>
          <noscript>
            <p className="mt-6 text-center">
              This form needs JavaScript. To apply by phone, call {ADMISSIONS_PHONE}.
            </p>
          </noscript>
        </Container>
      </section>
    </div>
  );
}
