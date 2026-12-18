"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PiMagnifyingGlass } from "react-icons/pi";
import { searchIndex } from "@/data/searchIndex";
import type { SearchGroup } from "@/lib/types";

const GROUP_ORDER: SearchGroup[] = ["Pages", "Campuses", "News", "Achievements"];

function SearchIcon() {
  return <PiMagnifyingGlass size={18} aria-hidden="true" />;
}

export default function SearchOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setIsOpen(false);
    setQuery("");
  };

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen(true);
      }
      if (event.key === "Escape") {
        close();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const results =
    normalizedQuery.length === 0
      ? []
      : searchIndex
          .filter(
            (entry) =>
              entry.title.toLowerCase().includes(normalizedQuery) ||
              entry.description.toLowerCase().includes(normalizedQuery)
          )
          .slice(0, 20);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Search the site"
        className="flex items-center justify-center rounded-md border border-border p-2 text-navy transition-colors hover:border-accent hover:text-accent"
      >
        <SearchIcon />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex justify-center px-4 pt-24">
          <div
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-fit w-full max-w-xl flex-col overflow-hidden rounded-lg border border-border bg-white shadow-xl">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <span className="text-accent">
                <SearchIcon />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search campuses, news, pages…"
                className="flex-1 bg-transparent text-base text-navy outline-none placeholder:text-text-secondary"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary hover:text-navy"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {normalizedQuery.length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-text-secondary">
                  Start typing to search the whole site.
                </p>
              )}

              {normalizedQuery.length > 0 && results.length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-text-secondary">
                  No results for &ldquo;{query}&rdquo;.
                </p>
              )}

              {GROUP_ORDER.map((group) => {
                const groupResults = results.filter((entry) => entry.group === group);
                if (groupResults.length === 0) return null;

                return (
                  <div key={group} className="border-b border-border last:border-b-0">
                    <p className="px-5 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      {group}
                    </p>
                    <div className="flex flex-col pb-2">
                      {groupResults.map((entry) => (
                        <Link
                          key={`${entry.group}-${entry.href}-${entry.title}`}
                          href={entry.href}
                          onClick={close}
                          className="flex flex-col gap-0.5 px-5 py-2.5 hover:bg-background"
                        >
                          <span className="font-heading text-sm font-bold text-navy">
                            {entry.title}
                          </span>
                          <span className="text-xs text-text-secondary">{entry.description}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
