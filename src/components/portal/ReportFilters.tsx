"use client";

import { useRouter } from "next/navigation";
import { useTransition, type ReactNode } from "react";
import FilterSelect from "@/components/portal/FilterSelect";
import LogoLoader from "@/components/ui/LogoLoader";
import type { SelectOption } from "@/lib/types";

/** Session and campus above the report. The loader stands in for it until the new numbers arrive. */
export default function ReportFilters({
  filters,
  children,
}: {
  filters: { label: string; name: string; value: string; options: SelectOption[] }[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const apply = (form: HTMLFormElement) => {
    const query = new URLSearchParams();
    for (const [key, value] of new FormData(form)) if (value) query.set(key, String(value));
    startTransition(() => router.push(`/portal/reports?${query}`, { scroll: false }));
  };

  return (
    <>
      {filters.length > 0 && (
        <form className="flex flex-col gap-3 sm:flex-row">
          {filters.map((filter) => (
            <FilterSelect
              key={`${filter.name}-${filter.value}`}
              label={filter.label}
              name={filter.name}
              defaultValue={filter.value}
              options={filter.options}
              onChange={apply}
              className="sm:w-72"
            />
          ))}
        </form>
      )}
      {pending ? <LogoLoader label="Loading report" className="min-h-80" /> : children}
    </>
  );
}
