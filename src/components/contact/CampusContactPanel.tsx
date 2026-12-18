"use client";

import { useState } from "react";
import { PiArrowRight } from "react-icons/pi";
import CampusCarousel from "@/components/contact/CampusCarousel";
import CampusDirectoryModal from "@/components/contact/CampusDirectoryModal";
import type { Campus } from "@/lib/types";

export default function CampusContactPanel({ campuses }: { campuses: Campus[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div>
      <CampusCarousel campuses={campuses} />

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          View All Campuses
          <PiArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      {showAll && (
        <CampusDirectoryModal campuses={campuses} onClose={() => setShowAll(false)} />
      )}
    </div>
  );
}
