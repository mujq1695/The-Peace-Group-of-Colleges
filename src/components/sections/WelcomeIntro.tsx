import Image from "next/image";
import {
  PiCalendarBlankFill,
  PiBuildingsFill,
  PiTrophyFill,
  PiUsersThreeFill,
  PiGraduationCapFill,
  PiShieldCheckFill,
} from "react-icons/pi";
import CountUp from "@/components/motion/CountUp";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";

const MINI_STATS = [
  { icon: PiCalendarBlankFill, value: "20+", label: "Years of Excellence" },
  { icon: PiBuildingsFill, value: "11", label: "Campuses" },
  { icon: PiTrophyFill, value: "Top", label: "Board Results" },
  { icon: PiUsersThreeFill, value: "Experienced", label: "Faculty" },
  { icon: PiGraduationCapFill, value: "Full Span", label: "Montessori–Intermediate" },
  { icon: PiShieldCheckFill, value: "100%", label: "Commitment to Quality" },
];

export default function WelcomeIntro() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-lg sm:w-2/5">
            <Image src="/hero_img02.png" alt="A PEACE Group campus" fill className="object-cover" />
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Welcome to PEACE
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              A Place Where Every Child Can Shine
            </h2>
            <GoldDivider align="left" />
            <p className="text-sm leading-relaxed text-text-secondary md:text-base">
              At The PEACE Group, we focus on academic excellence, character building, and
              all-round development to prepare students for a successful future — built on the
              same disciplined, fairness-first philosophy across every campus.
            </p>
            <div>
              <Button href="/about" variant="secondary">
                Know More About Us
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-6">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6">
            {MINI_STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
                  <Icon size={22} className="text-accent" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-heading text-base font-bold text-navy">
                    <CountUp value={value} />
                  </span>
                  <span className="text-[11px] leading-tight text-text-secondary">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
