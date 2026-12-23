import Image from "next/image";
import Link from "next/link";
import { PiCrownFill, PiGlobeHemisphereEastFill, PiMedalFill, PiTrophyFill } from "react-icons/pi";
import CountUp from "@/components/motion/CountUp";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievementHighlights } from "@/data/achievementHighlights";

const ICONS = { trophy: PiTrophyFill, crown: PiCrownFill, globe: PiGlobeHemisphereEastFill, medal: PiMedalFill };

type WallOfFameProps = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Home page: adds "View All Achievements". */
  showButton?: boolean;
};

/**
 * The celebratory navy band of achievement highlights: a trophy photo under a navy shade, gold
 * badge icons, counting figures. Used at the top of /achievements ("Wall of Fame") and on the
 * home page ("Pride of PEACE"). Each figure links to its section of /achievements.
 */
export default function WallOfFame({ eyebrow, title, description, showButton = false }: WallOfFameProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-16 md:py-24">
      <Image src="/gallery/cocurricular-5.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy-dark/[0.93]" />
      <Container className="relative z-10 flex flex-col gap-12">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} light />
        <ul data-reveal className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {achievementHighlights.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col items-center gap-2.5 rounded-lg border border-white/15 bg-white/5 px-3 pb-5 pt-6 text-center sm:gap-3 sm:px-5 sm:pb-7 sm:pt-8 transition-colors hover:border-accent hover:bg-white/10"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent bg-navy shadow-md sm:h-16 sm:w-16">
                    <Icon className="h-6 w-6 text-accent sm:h-[30px] sm:w-[30px]" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-4xl font-bold leading-none sm:text-5xl text-white">
                    <CountUp value={item.value} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:text-xs sm:tracking-[0.18em] md:text-sm">
                    {item.label}
                  </span>
                  <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
                  <span className="text-xs leading-relaxed text-white/75 sm:text-sm">{item.detail}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        {showButton && (
          <div className="flex justify-center">
            <Button href="/achievements" variant="outline-light">
              View All Achievements <span aria-hidden="true">→</span>
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
