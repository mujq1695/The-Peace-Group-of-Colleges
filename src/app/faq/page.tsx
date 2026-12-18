import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/sections/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions about admissions, academics, campus life, and fees at The PEACE Group of Schools & Colleges.",
};

export default function FaqPage() {
  return (
    <div className="bg-background py-16 md:py-24">
      <Container className="mx-auto flex max-w-3xl flex-col gap-10">
        <SectionHeading
          as="h1"
          eyebrow="Still Have Questions?"
          title="Frequently Asked Questions"
          description="Answers to what families ask most. For anything specific to your campus, reach out directly."
          align="left"
        />
        <FaqAccordion />
      </Container>
    </div>
  );
}
