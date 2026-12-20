import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore PEACE Group's academic programs, from Montessori through F.Sc, and our intensive tutorial-based learning system.",
};

const LEVELS = [
  { stage: "Montessori", detail: "Early childhood foundation through play-based and structured learning." },
  { stage: "Primary", detail: "Core literacy, numeracy, and co-curricular grounding from Grade 1–5." },
  { stage: "Middle", detail: "Expanding subject depth and introducing science and languages, Grade 6–8." },
  { stage: "Matric (SSC)", detail: "Board-aligned curriculum with intensive tutorial support, Grade 9–10." },
  { stage: "F.Sc", detail: "Pre-Medical and Pre-Engineering tracks preparing students for professional study." },
];

const PILLARS = [
  {
    title: "Session Breakdown",
    body: "A structured academic calendar balancing instruction, assessment, and co-curricular time across the year.",
  },
  {
    title: "Tutorial System",
    body: "Small-group, closely supervised tutorials that reinforce classroom learning and close gaps early.",
  },
  {
    title: "Literary & Co-Curricular Pursuits",
    body: "Debates, Qirat, Naat, and quiz competitions run alongside academics to build well-rounded students.",
  },
  {
    title: "Academic Council",
    body: "Faculty oversight ensuring consistent teaching quality and curriculum standards across every campus.",
  },
];

export default function AcademicsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Our Curriculum"
            title="Academics at PEACE"
            description="A single academic standard, from Montessori to F.Sc, applied consistently across every campus."
            align="left"
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            Montessori to F.Sc
          </h2>
          <GoldDivider align="left" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LEVELS.map((level) => (
              <div key={level.stage} className="flex flex-col gap-2 rounded-lg border border-border bg-background p-5">
                <span className="font-heading text-lg font-bold text-navy">{level.stage}</span>
                <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
                <p className="text-sm text-text-secondary">{level.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How We Teach"
            title="Our Education Framework"
            description="The four pillars that keep every PEACE campus academically consistent."
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex flex-col gap-3 rounded-lg border border-border bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-navy">{pillar.title}</h3>
                <p className="text-sm text-text-secondary">{pillar.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
