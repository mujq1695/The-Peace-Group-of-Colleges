"use client";

import { useEffect, useState } from "react";
import CampusContactCard from "@/components/contact/CampusContactCard";
import type { Campus } from "@/lib/types";

const PER_PAGE = 4;
const INTERVAL_MS = 4500;

export default function CampusCarousel({ campuses }: { campuses: Campus[] }) {
  const totalPages = Math.max(1, Math.ceil(campuses.length / PER_PAGE));
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const id = setInterval(() => {
      setPage((current) => (current + 1) % totalPages);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, totalPages]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {Array.from({ length: totalPages }).map((_, pageIndex) => (
            <div key={pageIndex} className="grid w-full shrink-0 grid-cols-2 gap-4">
              {campuses
                .slice(pageIndex * PER_PAGE, pageIndex * PER_PAGE + PER_PAGE)
                .map((campus) => (
                  <CampusContactCard key={campus.slug} campus={campus} />
                ))}
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPage(index)}
              aria-label={`Go to campus page ${index + 1}`}
              aria-current={index === page}
              className={`h-2 rounded-full transition-all ${
                index === page ? "w-6 bg-accent" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
