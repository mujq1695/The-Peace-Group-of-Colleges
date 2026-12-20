"use client";

import { useState } from "react";
import Link from "next/link";
import { PiList, PiX, PiCaretDown } from "react-icons/pi";
import { primaryNav } from "@/data/nav";
import Button from "@/components/ui/Button";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => {
    setIsOpen(false);
    setExpanded(null);
  };

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        className="flex items-center justify-center rounded-md border border-border p-2 text-navy"
      >
        <PiList size={22} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-charcoal/50" onClick={close} aria-hidden="true" />
          <div className="relative ml-auto flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-heading text-lg font-bold text-navy">Menu</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="rounded-md border border-border p-2 text-navy"
              >
                <PiX size={16} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile primary">
              {primaryNav.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = expanded === item.label;

                return (
                  <div key={item.label} className="border-b border-border">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href ?? "/"}
                        onClick={close}
                        className="flex-1 py-3 font-heading text-lg font-semibold text-navy"
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setExpanded(isExpanded ? null : item.label)}
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                          className="p-3 text-navy"
                        >
                          <PiCaretDown
                            size={12}
                            aria-hidden="true"
                            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isExpanded && (
                      <div className="flex flex-col gap-2 pb-4 pl-3">
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={close}
                            className="py-1 text-sm text-text-secondary hover:text-accent"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3" onClick={close}>
              <Button href="/apply" className="w-full">
                Apply Now <span aria-hidden="true">→</span>
              </Button>
              <Button href="/track" variant="secondary" className="w-full">
                Track My Application
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
