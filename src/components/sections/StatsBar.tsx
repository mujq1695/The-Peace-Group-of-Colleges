import { PiBuildingsFill, PiCalendarBlankFill, PiTrophyFill, PiUsersThreeFill } from "react-icons/pi";
import Container from "@/components/ui/Container";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

const STATS = [
  { icon: PiBuildingsFill, value: "11+", label: "Campuses" },
  { icon: PiCalendarBlankFill, value: "20+", label: "Years of Excellence" },
  { icon: PiTrophyFill, value: "Top", label: "Board Results" },
  { icon: PiUsersThreeFill, value: "Experienced", label: "Faculty" },
];

export default function StatsBar() {
  return (
    <section className="on-dark relative w-full overflow-hidden bg-navy">
      <PlaceholderImage label="" className="absolute inset-0 h-full w-full" />
      <span className="sr-only">Background: PEACE campus photography</span>
      <div className="absolute inset-0 bg-gradient-to-r from-navy from-20% via-navy/75 via-60% to-navy/30" />

      <Container className="relative z-10 grid grid-cols-2 divide-y divide-white/15 md:grid-cols-4 md:divide-y-0 md:divide-x">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <Icon size={26} className="text-accent" aria-hidden="true" />
            <span className="font-heading text-2xl font-bold text-white md:text-3xl">{value}</span>
            <span className="text-xs uppercase tracking-[0.15em] text-white/70 md:text-sm">
              {label}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
