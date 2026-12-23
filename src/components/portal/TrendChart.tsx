"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import type { TrendPoint } from "@/lib/applications/trend";

const MAX_TICKS = 4;
const MAX_LABELS = 6;

/** A round step (1, 2, 5, 10, 20...) that splits `max` into at most MAX_TICKS parts. */
function tickStep(max: number): number {
  for (let power = 1; ; power *= 10)
    for (const base of [1, 2, 5]) if (max / (base * power) <= MAX_TICKS) return base * power;
}

/** Columns over time. Point at one, or use the arrow keys, to read it. */
export default function TrendChart({ points, label }: { points: TrendPoint[]; label: string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...points.map((point) => point.count));
  const step = tickStep(max);
  const top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: top / step + 1 }, (_, index) => index * step);
  const labelEvery = Math.ceil(points.length / MAX_LABELS);

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(((event.clientX - box.left) / box.width) * points.length);
    setActive(Math.min(Math.max(index, 0), points.length - 1));
  }

  function handleKey(event: KeyboardEvent) {
    const last = points.length - 1;
    const next = {
      ArrowLeft: Math.max((active ?? points.length) - 1, 0),
      ArrowRight: Math.min((active ?? -1) + 1, last),
      Home: 0,
      End: last,
      Escape: null,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
  }

  const shown = active === null ? undefined : points[active];
  // How far along the chart the point is. Shifting the tooltip by the same share keeps it inside.
  const position = active === null ? 0 : ((active + 0.5) / points.length) * 100;

  return (
    <div className="flex gap-3 pt-10 text-xs text-text-secondary">
      <div aria-hidden="true" className="relative h-56 w-6 shrink-0 text-right tabular-nums">
        {ticks.map((tick) => (
          <span
            key={tick}
            className="absolute right-0 translate-y-1/2 leading-none"
            style={{ bottom: `${(tick / top) * 100}%` }}
          >
            {tick.toLocaleString("en")}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div
          role="img"
          aria-label={label}
          tabIndex={0}
          onKeyDown={handleKey}
          onBlur={() => setActive(null)}
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          onPointerLeave={() => setActive(null)}
          className="relative h-56"
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              className={`absolute inset-x-0 border-t ${tick === 0 ? "border-text-secondary/40" : "border-border"}`}
              style={{ bottom: `${(tick / top) * 100}%` }}
            />
          ))}
          <div className="absolute inset-0 flex items-end">
            {points.map((point, index) => (
              <span
                key={point.detail}
                className={`flex h-full flex-1 items-end justify-center px-px ${index === active ? "bg-navy/5" : ""}`}
              >
                <span
                  className={`w-full max-w-6 rounded-t ${index === active ? "bg-navy-dark" : "bg-navy"}`}
                  style={{ height: `${(point.count / top) * 100}%` }}
                />
              </span>
            ))}
          </div>
          {shown && (
            <span
              className="pointer-events-none absolute bottom-full z-10 mb-1 whitespace-nowrap rounded-md border border-border bg-white px-3 py-1.5 text-sm shadow-sm"
              style={{ left: `${position}%`, transform: `translateX(-${position}%)` }}
            >
              <strong className="text-navy">{shown.count.toLocaleString("en")}</strong>{" "}
              {shown.detail}
            </span>
          )}
        </div>
        <div aria-hidden="true" className="mt-2 flex">
          {points.map((point, index) => (
            <span key={point.detail} className="flex w-0 flex-1 justify-center whitespace-nowrap">
              {index % labelEvery === 0 && point.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
