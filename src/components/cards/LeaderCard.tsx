import Image from "next/image";
import type { Leader } from "@/lib/types";

export default function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <div className="relative aspect-[4/5] bg-background">
        <Image
          src={leader.photo}
          alt={leader.name}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="font-heading text-xl font-bold text-navy">{leader.name}</h3>
        <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
        <p className="text-sm font-semibold text-accent">{leader.role}</p>
        <p className="text-sm text-text-secondary">{leader.organization}</p>
      </div>
    </div>
  );
}
