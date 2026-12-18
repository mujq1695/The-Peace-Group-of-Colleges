"use client";

import { useState } from "react";
import Image from "next/image";
import { PiSparkle, PiPlayFill } from "react-icons/pi";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";

// The admissions film from the school's own YouTube channel, as shown on the old homepage.
const YOUTUBE_VIDEO_ID = "uGkmb2lwFsw";

export default function VideoSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <PiSparkle size={36} className="text-accent" aria-hidden="true" />
        <h2 className="font-heading text-3xl font-bold text-navy md:text-5xl">Experience PEACE</h2>
        <GoldDivider />
        <p className="max-w-xl text-base text-text-secondary md:text-lg">
          Discover the PEACE experience through the eyes of our students and the campuses that
          inspire them every day.
        </p>

        <div className="relative mx-auto mt-4 aspect-video w-full max-w-4xl overflow-hidden rounded-lg border border-border bg-navy">
          {isLoaded ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1`}
              title="Experience PEACE"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              className="group relative h-full w-full"
              aria-label="Play video: Experience PEACE"
            >
              <Image
                src="/video-poster.jpg"
                alt=""
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-16 w-16 items-center justify-center">
                  {/* Soft halo that expands and fades in on hover, like YouTube's play button —
                      subtle, not a wide glow. */}
                  <span
                    className="absolute inset-0 scale-100 rounded-full bg-gold/0 transition-all duration-300 group-hover:scale-[1.35] group-hover:bg-gold/25"
                    aria-hidden="true"
                  />
                  {/* Deliberately `bg-navy`/`border-gold` fixed colors (not `accent`) — a
                      solid brand-color combo, same reasoning as Button.tsx's primary variant:
                      it must stay the same regardless of what it's placed over. */}
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-navy shadow-lg transition-transform group-hover:scale-105">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40">
                      <PiPlayFill size={18} className="ml-0.5 text-gold" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </span>
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
