"use client";

import { useState } from "react";
import { PiCaretDown } from "react-icons/pi";
import GoldDivider from "@/components/ui/GoldDivider";
import { faqItems } from "@/data/faq";
import type { FaqCategory } from "@/lib/types";

const CATEGORIES: FaqCategory[] = ["Admissions", "Academics", "Campus Life", "Fees"];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <PiCaretDown
      size={13}
      aria-hidden="true"
      className={`shrink-0 text-accent transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    />
  );
}

export default function FaqAccordion() {
  const [openKeys, setOpenKeys] = useState<Set<string>>(new Set());

  const toggle = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-14">
      {CATEGORIES.map((category) => {
        const items = faqItems.filter((item) => item.category === category);

        return (
          <div key={category} className="flex flex-col gap-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy md:text-2xl">{category}</h2>
              <div className="mt-3">
                <GoldDivider align="left" />
              </div>
            </div>

            <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-white">
              {items.map((item) => {
                const key = `${category}-${item.question}`;
                const isOpen = openKeys.has(key);

                return (
                  <div key={key}>
                    <button
                      type="button"
                      onClick={() => toggle(key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-heading text-base font-semibold text-navy">
                        {item.question}
                      </span>
                      <ChevronIcon open={isOpen} />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary md:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
