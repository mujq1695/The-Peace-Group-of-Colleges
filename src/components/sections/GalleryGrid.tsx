"use client";

import { useState } from "react";
import Image from "next/image";
import { PiMagnifyingGlassPlus } from "react-icons/pi";
import Lightbox from "@/components/ui/Lightbox";
import { galleryCategories, galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/lib/types";

/**
 * Tile sizes for the 4-column grid: some large tiles, then enough wide ones at the end that the
 * last row is always full, whatever the number of photos.
 */
function mosaicSpans(count: number): string[] {
  const isLarge = (index: number) => count > 4 && index % 10 === 0 && index < count - 4;
  const large = Array.from({ length: count }, (_, index) => isLarge(index));
  const cells = count + large.filter(Boolean).length * 3;
  let wideLeft = (4 - (cells % 4)) % 4;

  const spans: string[] = large.map((big) => (big ? "col-span-2 row-span-2" : ""));
  for (let index = count - 1; index >= 0 && wideLeft > 0; index--) {
    if (large[index]) continue;
    spans[index] = "col-span-2";
    wideLeft--;
  }
  return spans;
}

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered =
    active === "All" ? galleryItems : galleryItems.filter((item) => item.category === active);
  const spans = mosaicSpans(filtered.length);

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
          <button
            key={item.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`View full image: ${item.title}`}
            className={`on-dark group cursor-zoom-in text-left relative overflow-hidden rounded-lg ${spans[index]}`}
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes={
                spans[index]
                  ? "(min-width: 768px) 640px, 100vw"
                  : "(min-width: 768px) 320px, 50vw"
              }
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
            <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-navy/70 text-accent">
              <PiMagnifyingGlassPlus size={14} aria-hidden="true" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
                {item.category}
              </span>
              <p className="mt-1 font-heading text-sm font-bold leading-snug text-white">
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-text-secondary">
          No photos in this category yet — check back soon.
        </p>
      )}

      {openIndex !== null && (
        <Lightbox
          items={filtered.map(({ src, title, category }) => ({ src, title, eyebrow: category }))}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
