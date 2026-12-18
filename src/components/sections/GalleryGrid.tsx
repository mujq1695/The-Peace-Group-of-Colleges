"use client";

import { useState } from "react";
import { PiCameraFill } from "react-icons/pi";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { galleryCategories, galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/lib/types";

function CameraIcon() {
  return <PiCameraFill size={14} aria-hidden="true" />;
}

const MOSAIC_PATTERN = (index: number) => {
  if (index % 7 === 0) return "col-span-2 row-span-2";
  if (index % 5 === 0) return "row-span-2";
  return "";
};

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");

  const filtered =
    active === "All" ? galleryItems : galleryItems.filter((item) => item.category === active);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {(["All", ...galleryCategories] as const).map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              active === category
                ? "border-gold bg-gold text-navy"
                : "border-border text-navy hover:border-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid auto-rows-[160px] grid-cols-2 gap-4 [grid-auto-flow:dense] md:auto-rows-[200px] md:grid-cols-4">
        {filtered.map((item, index) => (
          <div
            key={item.id}
            className={`on-dark group relative overflow-hidden rounded-lg ${MOSAIC_PATTERN(index)}`}
          >
            <PlaceholderImage
              label=""
              className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
            <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-navy/70 text-accent">
              <CameraIcon />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
                {item.category}
              </span>
              <p className="mt-1 font-heading text-sm font-bold leading-snug text-white">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-text-secondary">
          No photos in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
