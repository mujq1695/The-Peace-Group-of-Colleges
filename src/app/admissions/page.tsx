import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions process and requirements for The PEACE Group of Schools & Colleges, Session 2026-2027.",
};

const STEPS = [
  {
    step: "01",
    title: "Visit the Admissions Portal",
    body: "Open our Online Admission Portal to begin — no paperwork needed to start.",
  },
  {
    step: "02",
    title: "Complete the Application Form",
    body: "Fill in every field carefully — an incomplete form is the single biggest cause of delay.",
  },
  {
    step: "03",
    title: "Submit",
    body: "Review your entries, then submit the form through the portal.",
  },
  {
    step: "04",
    title: "Follow Up With Us",
    body: "Call 0342-3131444 or email admission@thepeace.edu.pk to confirm your submission and next steps.",
  },
];

export default function AdmissionsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Session 2026-2027"
            title="Admissions"
            description="Enrolling students from Montessori through Intermediate (Pre-Medical, Pre-Engineering, and I.C.S) across all 11 PEACE campuses."
            align="left"
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            How to Apply
          </h2>
          <GoldDivider align="left" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div key={item.step} className="flex flex-col gap-3">
                <span className="font-heading text-3xl font-bold text-accent">{item.step}</span>
                <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            Ready to Begin?
          </h2>
          <GoldDivider />
          <p className="max-w-xl text-text-secondary">
            Our admissions office can be reached directly at{" "}
            <a href="mailto:admission@thepeace.edu.pk" className="font-semibold text-navy hover:text-accent">
              admission@thepeace.edu.pk
            </a>
            , or contact your nearest campus for guidance specific to your child&apos;s grade.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="https://admissions.thepeace.edu.pk/" external>
              Apply Online <span aria-hidden="true">↗</span>
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
            <Button href="/admissions/fee-structure" variant="secondary">
              View Fee Structure
            </Button>
          </div>
          <div className="flex gap-6">
            <Link href="/campuses" className="text-sm font-semibold text-accent hover:text-navy">
              Find your nearest campus →
            </Link>
            <Link href="/faq" className="text-sm font-semibold text-accent hover:text-navy">
              Read our FAQ →
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
