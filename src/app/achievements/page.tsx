import type { Metadata } from "next";
import Link from "next/link";
import { PiCalendarBlankFill, PiBuildingsFill, PiShieldCheckFill, PiArrowRight } from "react-icons/pi";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import AchievementCard from "@/components/cards/AchievementCard";
import { achievements } from "@/data/achievements";

const boardOrder = Array.from(new Set(achievements.map((achievement) => achievement.board)));
const achievementsByBoard = boardOrder.map((board) => ({
  board,
  items: achievements.filter((achievement) => achievement.board === board),
}));

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Board toppers and top results from The PEACE Group of Schools & Colleges across Khyber Pakhtunkhwa.",
};

const SUMMARY_STATS = [
  { icon: PiCalendarBlankFill, value: "20+", label: "Years of Excellence" },
  { icon: PiBuildingsFill, value: "11", label: "Campuses" },
  { icon: PiShieldCheckFill, value: "100%", label: "Commitment to Quality" },
];

export default function AchievementsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            showMark
            eyebrow="Celebrating Excellence. Inspiring Futures."
            title="Our Achievements"
            description="Consistent excellence. Proven results. Trusted legacy."
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-16">
            {achievementsByBoard.map(({ board, items }) => (
              <div key={board} className="flex flex-col gap-14">
                <div className="flex flex-col gap-3">
                  <h2 className="font-heading text-xl font-bold text-navy md:text-2xl">{board}</h2>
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
