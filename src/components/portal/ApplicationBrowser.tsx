"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useOptimistic,
  useTransition,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import Button from "@/components/ui/Button";
import LogoLoader from "@/components/ui/LogoLoader";

type Navigate = (href: string, status?: string) => void;
const NavigateContext = createContext<Navigate>(() => {});

/** A link inside the list that shows the loader at once, for filters and page numbers. */
export function ListLink({
  href,
  status,
  ...props
}: {
  href: string;
  /** The filter this link turns on, if it is one. */
  status?: string;
  className?: string;
  "aria-current"?: "page";
  children: ReactNode;
}) {
  const navigate = useContext(NavigateContext);
  function handleClick(event: MouseEvent) {
    // Leave "open in a new tab" to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href, status);
  }
  return <Link href={href} onClick={handleClick} {...props} />;
}

const CONTROL =
  "w-full rounded-md border border-text-secondary/50 bg-white px-4 py-2.5 text-base font-normal text-charcoal hover:border-navy";

/**
 * Search, campus and status filters around the list. The chosen filter lights up on the click and
 * the loader stands in for the list until the server answers.
 */
export default function ApplicationBrowser({
  filters,
  status,
  search,
  campusSlug,
  campuses,
  children,
}: {
  filters: { status: string; label: string; count: number; href: string }[];
  status: string;
  search: string;
  campusSlug: string;
  /** Left out for campus staff, who only have one. */
  campuses?: { slug: string; name: string }[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [shownStatus, setShownStatus] = useOptimistic(status);

  const navigate: Navigate = (href, next) =>
    startTransition(() => {
      if (next !== undefined) setShownStatus(next);
      router.push(href, { scroll: false });
    });

  function submit(form: HTMLFormElement) {
    const query = new URLSearchParams();
    for (const [key, value] of new FormData(form)) if (value) query.set(key, String(value));
    navigate(query.size > 0 ? `/portal?${query}` : "/portal");
  }

  return (
    <NavigateContext value={navigate}>
      <form
        key={`${search}|${campusSlug}`}
        action="/portal"
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          submit(event.currentTarget);
        }}
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        {shownStatus && <input type="hidden" name="status" value={shownStatus} />}
        <label className="flex flex-1 flex-col gap-1.5 text-sm font-semibold text-navy">
          Search
          <input
            type="search"
            name="q"
            defaultValue={search}
            maxLength={80}
            placeholder="Name, reference or mobile number"
            className={CONTROL}
          />
        </label>
        {campuses && (
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-navy sm:w-72">
            Campus
            <select
              name="campus"
              defaultValue={campusSlug}
              onChange={(event) => submit(event.currentTarget.form!)}
              className={CONTROL}
            >
              <option value="">All campuses</option>
              {campuses.map((campus) => (
                <option key={campus.slug} value={campus.slug}>
                  {campus.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <Button type="submit">Search</Button>
      </form>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        {filters.map((filter) => {
          const active = filter.status === shownStatus;
          return (
            <ListLink
              key={filter.status}
              href={filter.href}
              status={filter.status}
              aria-current={active ? "page" : undefined}
              className={`rounded-md border px-3 py-2 font-semibold ${
                active
                  ? "border-navy bg-navy text-white"
                  : "border-border bg-white text-navy hover:border-navy"
              }`}
            >
              {filter.label} ({filter.count})
            </ListLink>
          );
        })}
      </nav>

      {pending ? (
        <LogoLoader label="Loading applications" className="min-h-80" />
      ) : (
        children
      )}
    </NavigateContext>
  );
}
