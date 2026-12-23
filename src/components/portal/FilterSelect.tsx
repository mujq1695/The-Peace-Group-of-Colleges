import type { SelectOption } from "@/lib/types";

export const FILTER_CONTROL =
  "h-12 w-full rounded-md border border-text-secondary/50 bg-white px-4 text-base font-normal text-charcoal hover:border-navy";

/** A filter that applies as soon as something is chosen. `onChange` gets the form it sits in. */
export default function FilterSelect({
  label,
  name,
  defaultValue,
  options,
  onChange,
  className = "",
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: SelectOption[];
  onChange: (form: HTMLFormElement) => void;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-semibold text-navy ${className}`}>
      {label}
      <select
        name={name}
        defaultValue={defaultValue}
        onChange={(event) => onChange(event.currentTarget.form!)}
        className={FILTER_CONTROL}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
