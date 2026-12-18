import { PiTrophyFill, PiMedalFill, PiCertificateFill, PiStarFill } from "react-icons/pi";
import GoldDivider from "@/components/ui/GoldDivider";
import type { Achievement } from "@/lib/types";

const BADGES = { trophy: PiTrophyFill, medal: PiMedalFill, award: PiCertificateFill };

export default function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Badge = BADGES[achievement.icon];

  return (
    <div className="relative flex flex-col rounded-xl border border-border bg-white px-5 pb-6 pt-14 text-center shadow-sm">
      <span className="on-dark absolute left-1/2 top-0 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-navy shadow-md">
        <Badge size={32} className="text-accent" aria-hidden="true" />
      </span>

      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {achievement.board}
      </span>

      <h3 className="mt-1 font-heading text-xl font-bold leading-tight text-navy">
        {achievement.title}
      </h3>

      <div className="my-3">
        <GoldDivider />
      </div>

      <p className="font-heading text-lg text-navy">{achievement.studentName}</p>
      <p className="mt-0.5 text-sm text-text-secondary">{achievement.studentDetail}</p>

      <div className="my-4 border-t border-border" />

      <div className="flex flex-1 items-center gap-4 text-left">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-accent/40 text-accent">
          <PiCertificateFill size={26} aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary">
            Marks Obtained
          </p>
          <p className="font-heading text-xl font-bold text-accent">{achievement.marks}</p>
          <p className="text-sm text-text-secondary">{achievement.exam}</p>
        </div>
      </div>

      <div className="my-4 border-t border-border" />

      <p className="flex items-center justify-center gap-2 text-sm text-navy/80">
        <PiStarFill size={14} className="shrink-0 text-accent" aria-hidden="true" />
        {achievement.note}
      </p>
    </div>
  );
}
