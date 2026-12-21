import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";

export const metadata: Metadata = {
  title: "Fee Structure",
  description: "Fee structure, payment schedule, and fee policies for The PEACE Group of Schools & Colleges.",
};

const PAYMENT_RULES = [
  {
    title: "Monthly Due Date",
    body: "Day scholar fees are payable by the 5th of each month. A daily late fine applies through month-end; accounts unpaid by then are struck off the rolls.",
  },
  {
    title: "New & Late-Joining Students",
    body: "New admissions are billed full annual tuition; students joining mid-session are billed from the point of enrollment — your campus office will confirm the exact calculation.",
  },
  {
    title: "Board Class Students",
    body: "Fees remain payable for every month a student's name is on the rolls, including examination and practical days, through to the end of their final term.",
  },
];

const COMPLIANCE_RULES = [
  {
    title: "Exam Eligibility",
    body: "Students with outstanding dues cannot sit board or annual examinations.",
  },
  {
    title: "Transfer Certificates",
    body: "Transfer certificates are issued only once all outstanding dues are cleared.",
  },
  {
    title: "Refund Policy",
    body: "Fees, once paid — including advance payments — are not refundable.",
  },
];

const EXTRA_CHARGES = [
  "Intermediate Computer Science (I.C.S) carries an additional Rs. 300/month, including for staff children.",
  "Boarding fees cover tuition and residence only — medical, laundry, pocket money, textbooks, stationery, and similar personal expenses are billed separately.",
];

export default function FeeStructurePage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Admissions"
            title="Fee Structure"
            description="Fees are reviewed annually and vary by campus and grade — the policies below apply across the network."
            align="left"
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Payment Schedule
            </h2>
            <div className="mt-4">
              <GoldDivider align="left" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PAYMENT_RULES.map((rule) => (
              <div key={rule.title} className="flex flex-col gap-2 border-t-2 border-accent pt-5">
                <h3 className="font-heading text-base font-bold text-navy">{rule.title}</h3>
                <p className="text-sm text-text-secondary">{rule.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Compliance &amp; Refunds
            </h2>
            <div className="mt-4">
              <GoldDivider align="left" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPLIANCE_RULES.map((rule) => (
              <div key={rule.title} className="rounded-lg border border-border bg-white p-5">
                <h3 className="font-heading text-base font-bold text-navy">{rule.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{rule.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Additional Charges
            </h2>
            <div className="mt-4">
              <GoldDivider align="left" />
            </div>
          </div>
          <ul className="flex flex-col gap-4">
            {EXTRA_CHARGES.map((note) => (
              <li key={note} className="flex items-start gap-3 text-base text-text-secondary">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>
          <p className="rounded-lg border border-border bg-background p-6 text-sm text-text-secondary">
            For exact fee figures by grade and campus, please contact your nearest PEACE campus
            directly — see the{" "}
            <Link href="/campuses" className="font-semibold text-accent hover:text-navy">
              campus directory
            </Link>{" "}
            for contact details.
          </p>
        </Container>
      </section>
    </div>
  );
}
