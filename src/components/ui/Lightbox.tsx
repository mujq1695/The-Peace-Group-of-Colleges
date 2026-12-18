"use client";

import { useLayoutEffect, useRef, type TouchEvent } from "react";
import Image from "next/image";
import { PiCaretLeft, PiCaretRight, PiX } from "react-icons/pi";

export type LightboxItem = {
  src: string;
  title: string;
  /** Small gold line above the title. */
  eyebrow?: string;
};

const SWIPE_DISTANCE = 50;
const CONTROL_CLASSES =
  "flex h-11 w-11 items-center justify-center rounded-md border border-white/30 bg-navy text-white transition-colors hover:border-accent hover:text-accent";

/**
 * Full-screen viewer that shows whole, uncropped images. Render it only while open. Uses the
 * browser's own modal dialog, which handles Escape, keeps focus inside and returns it on close.
 */
export default function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const item = items[index];
  const hasMany = items.length > 1;

  const step = (by: number) => {
    if (hasMany) onIndexChange((index + by + items.length) % items.length);
  };

  // Layout effect, so the dialog closes before it leaves the page and focus can go back.
  // The page behind is kept from scrolling while it is open.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const page = document.documentElement;
    const previousOverflow = page.style.overflow;
    dialog?.showModal();
    page.style.overflow = "hidden";
    return () => {
      page.style.overflow = previousOverflow;
      dialog?.close();
    };
  }, []);

  function handleTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return;
    const moved = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(moved) > SWIPE_DISTANCE) step(moved > 0 ? -1 : 1);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal/95 p-0 text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <span className="text-sm text-white/80">
            {hasMany && `${index + 1} of ${items.length}`}
          </span>
          <button type="button" onClick={onClose} aria-label="Close" className={CONTROL_CLASSES}>
            <PiX size={22} aria-hidden="true" />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={handleTouchEnd}
        >
          <div className="pointer-events-none absolute inset-x-4 inset-y-0 md:inset-x-24">
            <Image
              key={item.src}
              src={item.src}
              alt={item.title}
              fill
              loading="eager"
              sizes="100vw"
              className="object-contain"
            />
          </div>
          {hasMany && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className={`${CONTROL_CLASSES} absolute bottom-0 left-4 md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2`}
              >
                <PiCaretLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className={`${CONTROL_CLASSES} absolute bottom-0 right-4 md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2`}
              >
                <PiCaretRight size={22} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="px-4 py-5 text-center" aria-live="polite">
          {item.eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              {item.eyebrow}
            </p>
          )}
          <p className="mt-1 font-heading text-lg font-bold">{item.title}</p>
        </div>
      </div>
    </dialog>
  );
}
