"use client";

import { useState } from "react";
import Image from "next/image";
import { PiMagnifyingGlassPlus } from "react-icons/pi";
import Lightbox from "@/components/ui/Lightbox";
import { uniforms } from "@/data/uniforms";

const PHOTOS = uniforms.flatMap((uniform) =>
  uniform.seasons.map(({ season, photo }) => ({
    src: photo,
    eyebrow: `${season} uniform`,
    title: `${uniform.level}, ${uniform.group}`,
  }))
);

export default function UniformGuide() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {uniforms.map((uniform) => (
          <article
            key={`${uniform.level}-${uniform.group}`}
            className="flex flex-col overflow-hidden rounded-lg border border-border bg-white"
          >
            <header className="on-dark flex items-baseline justify-between gap-4 bg-navy px-5 py-4">
              <h3 className="font-heading text-lg font-bold text-white">{uniform.level}</h3>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                {uniform.group}
              </span>
            </header>

            <div className="grid flex-1 grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {uniform.seasons.map(({ season, photo, items }) => (
                <div key={season} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(PHOTOS.findIndex(({ src }) => src === photo))}
                    aria-label={`Enlarge: ${season} uniform, ${uniform.level}, ${uniform.group}`}
                    className="group relative h-72 w-full cursor-zoom-in overflow-hidden bg-background"
                  >
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="320px"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="on-dark absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy text-accent">
                      <PiMagnifyingGlassPlus size={16} aria-hidden="true" />
                    </span>
                  </button>
                  <div className="flex-1 border-t border-border p-5">
                    <h4 className="font-heading text-base font-bold text-navy">{season}</h4>
                    <span className="mt-2 block h-0.5 w-8 bg-accent" aria-hidden="true" />
                    <ul className="mt-4 flex flex-col gap-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-text-secondary"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={PHOTOS}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
