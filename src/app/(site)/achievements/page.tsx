import type { Metadata } from "next";
import Link from "next/link";
import { PiCalendarBlankFill, PiBuildingsFill, PiShieldCheckFill, PiArrowRight } from "react-icons/pi";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import AchievementCard from "@/components/cards/AchievementCard";
import SectionHeading from "@/components/ui/SectionHeading";
import CoCurricularGrid from "@/components/sections/CoCurricularGrid";
import WallOfFame from "@/components/sections/WallOfFame";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/data/pageHeroes";
import { achievements } from "@/data/achievements";

const boardOrder = Array.from(new Set(achievements.map((achievement) => achievement.board)));
const achievementsByBoard = boardOrder.map((board) => ({
  board,
  items: achievements.filter((achievement) => achievement.board === board),
}));

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Board toppers and wins in sports, olympiads, speech contests and festivals from The PEACE Group of Schools & Colleges across Khyber Pakhtunkhwa.",
};

const SUMMARY_STATS = [
  { icon: PiCalendarBlankFill, value: "20+", label: "Years of Excellence" },
  { icon: PiBuildingsFill, value: "11", label: "Campuses" },
  { icon: PiShieldCheckFill, value: "100%", label: "Commitment to Quality" },
];

export default function AchievementsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Celebrating Excellence. Inspiring Futures."
        title="Our Achievements"
        description="Board toppers in the classroom, and medals, trophies and awards beyond it."
        photo={pageHeroes.achievements}
      />

      <WallOfFame
        eyebrow="Wall of Fame"
        title="PEACE at a Glance"
        description="The results and titles our students have earned, from board examinations to international contests."
      />

      <nav aria-label="Achievements sections" className="border-y border-border bg-white">
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <a href="#academic" className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent">
            Board Results
          </a>
          <a href="#beyond" className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent">
            Beyond the Classroom
          </a>
        </Container>
      </nav>

      <section id="academic" className="scroll-mt-32 bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            eyebrow="Academic Excellence"
            title="Board Results"
            description="Top positions in board examinations across Khyber Pakhtunkhwa."
            align="left"
          />
          <div className="flex flex-col gap-16">
            {achievementsByBoard.map(({ board, items }) => (
              <div key={board} className="flex flex-col gap-14">
                <div className="flex flex-col gap-3">
                  <h3 className="font-heading text-xl font-bold text-navy md:text-2xl">{board}</h3>
                  <GoldDivider align="left" />
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-3">
                  {items.map((achievement) => (
                    <AchievementCard key={achievement.studentName} achievement={achievement} />
                  ))}
                </div>
              </div>
            ))}
          </div>

        </Container>
      </section>

      <section id="beyond" className="scroll-mt-32 bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="Sports, Competitions & Events"
            description="Medals, trophies and awards won by PEACE students at international, national, district and inter-campus level."
            align="left"
          />
          <CoCurricularGrid />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col divide-y divide-border rounded-xl border border-border sm:flex-row sm:divide-x sm:divide-y-0">
            {SUMMARY_STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-1 items-center justify-center gap-3 px-4 py-5">
                <Icon size={28} className="text-navy" aria-hidden="true" />
                <div className="text-left">
                  <p className="font-heading text-lg font-bold leading-tight text-navy">{value}</p>
                  <p className="text-[11px] uppercase tracking-wide text-text-secondary">{label}</p>
                </div>
              </div>
            ))}
            <Link
              href="/about"
              className="flex flex-1 items-center justify-center gap-2 px-4 py-5 text-sm font-semibold text-navy transition-colors hover:text-accent"
            >
              Learn More About Our Journey
              <PiArrowRight size={16} className="shrink-0 text-accent" aria-hidden="true" />
            </Link>
          </div>

          <p className="text-center text-sm text-text-secondary">
            Are you one of our graduates?{" "}
            <Link href="/alumni" className="font-semibold text-accent hover:text-navy">
              Reconnect with PEACE →
            </Link>
          </p>
        </Container>
      </section>
    </div>
  );
}
