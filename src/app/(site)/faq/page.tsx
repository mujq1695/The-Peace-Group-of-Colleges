import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/data/pageHeroes";
import FaqAccordion from "@/components/sections/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions about admissions, academics, campus life, and fees at The PEACE Group of Schools & Colleges.",
};

export default function FaqPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Still Have Questions?"
        title="Frequently Asked Questions"
        description="Answers to what families ask most. For anything specific to your campus, reach out directly."
        photo={pageHeroes.faq}
      />
      <section className="bg-background pb-16 md:pb-24">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <FaqAccordion />
        </Container>
      </section>
    </div>
  );
}
