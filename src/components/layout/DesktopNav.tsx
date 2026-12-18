"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiMapPinFill, PiCaretDown } from "react-icons/pi";
import { primaryNav } from "@/data/nav";

function PinIcon() {
  return <PiMapPinFill size={13} className="shrink-0 text-accent" aria-hidden="true" />;
}

const PANEL_WIDTH: Record<number, string> = {
  2: "w-[420px]",
  3: "w-[560px]",
  4: "w-[720px]",
};

export default function DesktopNav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const openNow = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };

  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <nav className="hidden lg:flex items-center" aria-label="Primary">
      {primaryNav.map((item) => {
        const hasChildren = Boolean(item.children?.length);
        const isOpen = openMenu === item.label;
        const active = isActive(item.href);
        const cols = item.panelCols ?? 4;

        return (
          <div
            key={item.label}
            className="relative shrink-0"
            onMouseEnter={() => hasChildren && openNow(item.label)}
            onMouseLeave={() => hasChildren && closeSoon()}
          >
            <Link
              href={item.href ?? "/"}
              aria-expanded={hasChildren ? isOpen : undefined}
              aria-haspopup={hasChildren ? "true" : undefined}
              className="group flex items-center gap-1 whitespace-nowrap px-2.5 py-2 xl:px-4"
            >
              <span className="relative whitespace-nowrap font-heading text-[15px] text-navy/90 group-hover:text-navy xl:text-base">
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-accent transition-transform duration-300 ease-out ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />
              </span>
              {hasChildren && (
                <PiCaretDown
                  size={11}
                  aria-hidden="true"
                  className={`mb-1 shrink-0 text-navy transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              )}
            </Link>

            {hasChildren && (
              <div
                className={`absolute left-1/2 top-full z-40 -translate-x-1/2 pt-3 transition-all duration-200 ease-out ${PANEL_WIDTH[cols]} ${
                  isOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                <div className="rounded-lg border border-border bg-white p-6 shadow-lg">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
                    {item.panelTitle ?? item.label}
                  </p>
                  <div
                    className="grid gap-x-6 gap-y-5"
                    style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                  >
                    {item.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="group flex flex-col gap-1 rounded-md px-2 py-1 -mx-2 hover:bg-background transition-colors"
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className="flex items-center gap-1.5 text-sm font-heading font-semibold text-navy group-hover:text-accent">
                          {item.showPin && <PinIcon />}
                          {child.label.replace(/^Abbottabad — /, "")}
                        </span>
                        {item.showDescription && child.description ? (
                          <span className="text-xs text-text-secondary">{child.description}</span>
                        ) : (
                          <span
                            className={`h-px w-6 bg-accent/60 ${item.showPin ? "ml-[18px]" : ""}`}
                          />
                        )}
                      </Link>
                    ))}
                  </div>
                  {item.viewAll && (
                    <div className="mt-5 border-t border-border pt-4">
                      <Link
                        href={item.viewAll.href}
                        className="text-sm font-semibold text-accent hover:text-navy"
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.viewAll.label} →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
