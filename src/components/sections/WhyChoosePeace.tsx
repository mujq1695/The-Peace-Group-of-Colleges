import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

const REASONS = [
  {
    title: "Fairness Over Favoritism",
    description: "Every student is treated equally, with progress earned through merit, not privilege.",
  },
  {
    title: "Intensive Learning Methods",
    description: "A disciplined, tutorial-based academic system built to produce board toppers.",
  },
  {
    title: "A Network, Not Just a School",
    description: "11+ campuses across KP, giving families a consistent standard wherever they are.",
  },
];

export default function WhyChoosePeace() {
  return (
    <section className="on-dark bg-charcoal py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Why Choose PEACE"
          title="An Environment Built for Transformation"
          description="From turmoil to tranquility, from stagnation to progress — PEACE's philosophy shapes every campus."
          light
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {REASONS.map((reason) => (
            <div key={reason.title} className="border-t border-accent/40 pt-5">
              <h3 className="font-heading text-lg font-bold text-white">{reason.title}</h3>
              <p className="mt-2 text-sm text-white/70">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button href="/admissions">
            Begin Your Admission Journey <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
