"use client";

import Link from "next/link";
import { useState } from "react";
import { PiMegaphoneFill, PiPauseFill, PiPlayFill } from "react-icons/pi";
import Container from "@/components/ui/Container";
import { announcements } from "@/data/announcements";
import type { Announcement } from "@/lib/types";

function Item({ item, hidden }: { item: Announcement; hidden?: boolean }) {
  const content = (
    <>
      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
      {item.text}
    </>
  );
  const classes = "flex items-center gap-3 whitespace-nowrap pr-10";
  if (!item.href) return <li className={classes}>{content}</li>;
  const external = /^https?:/.test(item.href);
  return (
    <li>
      {external ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
          className={`${classes} hover:text-accent hover:underline`}
        >
          {content}
        </a>
      ) : (
        <Link
          href={item.href}
          tabIndex={hidden ? -1 : undefined}
          className={`${classes} hover:text-accent hover:underline`}
        >
          {content}
        </Link>
      )}
    </li>
  );
}

/**
 * Thin navy bar under the header with messages scrolling on a loop. Pauses on hover, on keyboard
 * focus and with its pause button; does not move at all for reduced motion (it scrolls sideways by
 * hand instead). Messages come from src/data/announcements.ts.
 */
export default function AnnouncementTicker() {
  const [paused, setPaused] = useState(false);
  if (announcements.length === 0) return null;

  return (
    <section aria-label="Announcements" className="on-dark bg-navy text-white">
      <Container className="flex h-10 items-center gap-3 text-xs md:text-sm">
        <span className="flex shrink-0 items-center gap-1.5 rounded-sm bg-accent px-2 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-navy">
          <PiMegaphoneFill size={13} aria-hidden="true" />
          <span className="max-sm:sr-only">Notices</span>
        </span>
        <div className="ticker min-w-0 flex-1 overflow-hidden">
          <div
            className={`ticker-track flex w-max ${paused ? "is-paused" : ""}`}
            style={{ animationDuration: `${announcements.length * 9}s` }}
          >
            <ul className="flex">
              {announcements.map((item) => (
                <Item key={item.text} item={item} />
              ))}
            </ul>
            {/* A second copy makes the loop seamless; screen readers and Tab skip it. */}
            <ul className="ticker-copy flex" aria-hidden="true">
              {announcements.map((item) => (
                <Item key={item.text} item={item} hidden />
              ))}
            </ul>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play announcements" : "Pause announcements"}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white motion-reduce:hidden"
        >
          {paused ? <PiPlayFill size={14} aria-hidden="true" /> : <PiPauseFill size={14} aria-hidden="true" />}
        </button>
      </Container>
    </section>
  );
}
