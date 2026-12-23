"use client";

import { useState } from "react";
import CoCurricularCard from "@/components/cards/CoCurricularCard";
import { coCurricularAchievements, coCurricularCategories } from "@/data/coCurricular";
import type { CoCurricularCategory } from "@/lib/types";

type Filter = "All" | CoCurricularCategory;

/** "Beyond the Classroom" on /achievements: photo cards with category filter buttons. */
export default function CoCurricularGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  // Only offer categories that have at least one entry.
  const filters: Filter[] = [
    "All",
    ...coCurricularCategories.filter((category) =>
      coCurricularAchievements.some((item) => item.category === category),
    ),
  ];
  const items =
    filter === "All"
      ? coCurricularAchievements
      : coCurricularAchievements.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === option
                ? "border-gold bg-gold text-navy"
                : "border-border bg-white text-navy hover:border-accent hover:text-accent"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${items.length} ${items.length === 1 ? "achievement" : "achievements"}`}
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <CoCurricularCard
            key={item.id}
            item={item}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ))}
      </div>
    </div>
  );
}
