"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PiXBold } from "react-icons/pi";
import Button, { buttonClasses } from "@/components/ui/Button";
import { notice } from "@/data/announcements";

const STORAGE_KEY = "peace-notice-closed";
/** Never interrupt someone filling in a form or checking an application. */
const SKIP_PATHS = ["/apply", "/track"];

/**
 * The notice shown once, a moment after someone first opens the site (src/data/announcements.ts).
 * Closing it is remembered in the browser until the notice's id changes. Built on <dialog>, so
 * Escape closes it and keyboard focus stays inside while it is open.
 */
export default function NoticePopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!notice.active) return;
    const path = window.location.pathname;
    if (SKIP_PATHS.some((skip) => path === skip || path.startsWith(`${skip}/`))) return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === notice.id) return;
    } catch {
      // Storage blocked (private mode): still show it, just not remembered.
    }
    const timer = window.setTimeout(() => ref.current?.showModal(), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!notice.active) return null;

  const remember = () => {
    try {
      localStorage.setItem(STORAGE_KEY, notice.id);
    } catch {
      // Ignore: see above.
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="notice-title"
      onClose={remember}
      onClick={(event) => {
        const target = event.target as Element;
        // A click on the dimmed area outside the card, on a link, or on a close button.
        if (target === ref.current || target.closest("a, [data-close]")) ref.current?.close();
      }}
      className="notice-dialog m-auto w-[min(92vw,460px)] overflow-hidden rounded-lg bg-white p-0 shadow-xl backdrop:bg-navy-dark/70"
    >
      <div className="relative">
        {notice.image && (
          <div className="relative aspect-[16/9] w-full bg-border">
            <Image src={notice.image.src} alt={notice.image.alt} fill sizes="460px" className="object-cover" />
          </div>
        )}
        <button
          type="button"
          data-close
          aria-label="Close notice"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-md bg-white/90 text-navy shadow-sm transition-colors hover:bg-white"
        >
          <PiXBold size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="on-dark border-t-4 border-accent bg-navy px-6 py-4">
        <h2 id="notice-title" className="font-heading text-xl font-bold text-white">
          {notice.title}
        </h2>
      </div>
      <div className="flex flex-col gap-5 px-6 py-5">
        <p className="text-sm leading-relaxed text-text-secondary md:text-base">{notice.body}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          {notice.action && (
            <Button href={notice.action.href}>
              {notice.action.label} <span aria-hidden="true">→</span>
            </Button>
          )}
          <button type="button" data-close className={buttonClasses("secondary")}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
