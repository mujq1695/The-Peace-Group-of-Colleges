import type { IconType } from "react-icons";
import { PiCheckBold } from "react-icons/pi";
import { ADMISSIONS_PHONE } from "@/data/admissions";

type StepProgressProps = {
  steps: { label: string; Icon: IconType }[];
  current: number;
  disabled: boolean;
  onSelect: (step: number) => void;
};

/** Navy side panel on desktop; a "Step 2 of 5" bar on small screens. */
export default function StepProgress({ steps, current, disabled, onSelect }: StepProgressProps) {
  return (
    <aside className="on-dark bg-navy px-6 py-6 text-white lg:px-8 lg:py-10">
      <div className="lg:hidden">
        <p className="text-sm font-semibold">
          Step {current + 1} of {steps.length}: {steps[current].label}
        </p>
        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {steps.map((item, index) => (
            <span
              key={item.label}
              className={`h-1.5 flex-1 ${index <= current ? "bg-accent" : "bg-white/20"}`}
            />
          ))}
        </div>
      </div>

      <ol className="hidden flex-col gap-2 lg:flex">
        {steps.map(({ label, Icon }, index) => {
          const done = index < current;
          const active = index === current;
          const circle = (
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                done || active ? "border-accent text-accent" : "border-white/30 text-white/70"
              }`}
            >
              {done ? (
                <PiCheckBold size={16} aria-hidden="true" />
              ) : (
                <Icon size={20} aria-hidden="true" />
              )}
            </span>
          );

          return (
            <li key={label} aria-current={active ? "step" : undefined}>
              {done ? (
                <button
                  type="button"
                  onClick={() => onSelect(index)}
                  disabled={disabled}
                  className="flex w-full items-center gap-3 py-2 text-left text-sm text-white/80 hover:text-white"
                >
                  {circle}
                  {label}
                  <span className="sr-only"> (completed, go back to edit)</span>
                </button>
              ) : (
                <span
                  className={`flex items-center gap-3 py-2 text-sm ${
                    active ? "font-semibold text-white" : "text-white/70"
                  }`}
                >
                  {circle}
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-10 hidden border-t border-white/15 pt-6 text-sm leading-relaxed text-white/70 lg:block">
        Need help with the form? Call{" "}
        <a
          href={`tel:${ADMISSIONS_PHONE.replace("-", "")}`}
          className="font-semibold text-accent hover:text-white"
        >
          {ADMISSIONS_PHONE}
        </a>
      </p>
    </aside>
  );
}
