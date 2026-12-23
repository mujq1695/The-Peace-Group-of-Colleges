"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Panel = { id: string; label: string; content: ReactNode };

const INTERVAL_MS = 7000;

/**
 * Home page achievements: two tabs ("Board Results" | "Beyond the Classroom") whose panels slide
 * sideways, switching on their own every 7 seconds in a loop with the active tab following.
 * Both panels are always the same height (the track stretches them to the taller one and the photo
 * cards fill it), so nothing below moves when it slides. Auto-switching only runs on screens 768 px
 * and wider, while the section is on screen, and not for reduced motion; it pauses while the mouse
 * is over it or it has keyboard focus, and stops for good once someone picks a tab.
 */
export default function AchievementsShowcase({ panels }: { panels: Panel[] }) {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [canAuto, setCanAuto] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setCanAuto(query.matches);
    update();
    query.addEventListener("change", update);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      query.removeEventListener("change", update);
      io.disconnect();
    };
  }, []);

  const running = canAuto && visible && !stopped && !hovered && !focused;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % panels.length), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, panels.length]);

  const choose = (next: number, moveFocus = false) => {
    setStopped(true);
    setIndex(next);
    if (moveFocus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") choose((index + 1) % panels.length, true);
    else if (event.key === "ArrowLeft") choose((index - 1 + panels.length) % panels.length, true);
    else return;
    event.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      className="flex flex-col gap-8"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Achievements"
          className="flex rounded-md border border-border bg-white p-1"
          onKeyDown={onKeyDown}
        >
          {panels.map((panel, i) => {
            const active = i === index;
            return (
              <button
                key={panel.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`showcase-tab-${panel.id}`}
                aria-selected={active}
                aria-controls={`showcase-panel-${panel.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => choose(i)}
                className={`relative overflow-hidden rounded px-4 py-2 text-sm font-semibold transition-colors md:px-6 md:text-base ${
                  active ? "on-dark bg-navy text-white" : "text-navy hover:text-accent"
                }`}
              >
                {panel.label}
                {/* Time until the next switch. */}
                {active && running && (
                  <span
                    key={index}
                    className="showcase-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                    style={{ animationDuration: `${INTERVAL_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {panels.map((panel, i) => (
            <div
              key={panel.id}
              role="tabpanel"
              id={`showcase-panel-${panel.id}`}
              aria-labelledby={`showcase-tab-${panel.id}`}
              inert={i !== index}
              className="flex w-full shrink-0 flex-col px-1 pt-12"
            >
              {panel.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
