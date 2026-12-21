import type { ChangeEvent, HTMLAttributes, ReactNode } from "react";
import { PiWarningCircle } from "react-icons/pi";
import type { SelectOption } from "@/lib/types";

const CONTROL_CLASSES =
  "w-full rounded-md border bg-white px-4 py-3 text-base text-charcoal transition-colors";
const borderClass = (error?: string) =>
  error ? "border-red" : "border-text-secondary/50 hover:border-navy";

type FieldProps = {
  name: string;
  /** Only needed when two forms on a page share a field name. */
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
};

const describedBy = (name: string, error?: string, hint?: string) =>
  [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;

function Label({ optional, children }: { optional?: boolean; children: ReactNode }) {
  return (
    <>
      {children}
      {optional && <span className="font-normal text-text-secondary"> (optional)</span>}
    </>
  );
}

export function ErrorMessage({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="flex items-start gap-1.5 text-sm font-medium text-red">
      <PiWarningCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      {error}
    </p>
  );
}

function Messages({ name, error, hint }: { name: string; error?: string; hint?: string }) {
  return (
    <>
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-text-secondary">
          {hint}
        </p>
      )}
      <ErrorMessage name={name} error={error} />
    </>
  );
}

type TextFieldProps = FieldProps & {
  type?: "text" | "tel" | "email" | "date" | "password";
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  /** Renders a textarea with this many rows. */
  rows?: number;
};

export function TextField({
  name,
  id = name,
  label,
  value,
  onChange,
  error,
  hint,
  optional,
  rows,
  type = "text",
  autoComplete = "off",
  ...rest
}: TextFieldProps) {
  const shared = {
    id,
    name,
    value,
    autoComplete,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value),
    "aria-required": !optional,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy(id, error, hint),
    className: `${CONTROL_CLASSES} ${borderClass(error)}`,
    ...rest,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        <Label optional={optional}>{label}</Label>
      </label>
      {rows ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      <Messages name={id} error={error} hint={hint} />
    </div>
  );
}

type SelectFieldProps = FieldProps & {
  options: (SelectOption & { group?: string })[];
  placeholder: string;
};

export function SelectField({
  name,
  id = name,
  label,
  value,
  onChange,
  error,
  hint,
  optional,
  options,
  placeholder,
}: SelectFieldProps) {
  const groups = [...new Set(options.map((option) => option.group))];

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        <Label optional={optional}>{label}</Label>
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={`${CONTROL_CLASSES} ${borderClass(error)}`}
      >
        <option value="">{placeholder}</option>
        {groups.map((group) => {
          const items = options
            .filter((option) => option.group === group)
            .map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ));
          return group ? (
            <optgroup key={group} label={group}>
              {items}
            </optgroup>
          ) : (
            items
          );
        })}
      </select>
      <Messages name={id} error={error} hint={hint} />
    </div>
  );
}

export function ChoiceField({
  name,
  label,
  value,
  onChange,
  error,
  hint,
  optional,
  options,
}: FieldProps & { options: SelectOption[] }) {
  return (
    <fieldset className="flex flex-col gap-1.5" aria-describedby={describedBy(name, error, hint)}>
      <legend className="mb-1.5 text-sm font-semibold text-navy">
        <Label optional={optional}>{label}</Label>
      </legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option, index) => (
          <label
            key={option.value}
            className={`flex min-w-[8rem] flex-1 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-base transition-colors ${
              value === option.value
                ? "border-navy bg-navy/5 font-semibold text-navy"
                : `bg-white text-charcoal ${borderClass(error)}`
            }`}
          >
            <input
              // The first option carries the field's id so a validation error can focus it.
              id={index === 0 ? name : `${name}-${option.value}`}
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 shrink-0 accent-navy"
            />
            {option.label}
          </label>
        ))}
      </div>
      <Messages name={name} error={error} hint={hint} />
    </fieldset>
  );
}
