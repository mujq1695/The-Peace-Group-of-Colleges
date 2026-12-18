import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { Campus } from "@/lib/types";

export default function CampusCard({ campus }: { campus: Campus }) {
  return (
    <Link
      href={`/campuses/${campus.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-shadow hover:shadow-sm"
    >
      <PlaceholderImage label={campus.heroImageLabel} className="h-48 w-full" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
          {campus.region}
        </span>
        <h3 className="font-heading text-lg font-bold text-navy group-hover:text-accent">
          {campus.name}
        </h3>
        <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
        <p className="text-sm text-text-secondary">{campus.tagline}</p>
      </div>
    </Link>
  );
}
