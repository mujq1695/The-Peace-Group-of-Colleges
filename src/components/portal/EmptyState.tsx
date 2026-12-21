import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { PiUserFill } from "react-icons/pi";

export default function EmptyState({
  title = "No Data Found",
  Icon = PiUserFill,
  children,
}: {
  title?: string;
  Icon?: IconType;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-white px-6 py-16 text-center">
      <span className="on-dark flex h-28 w-28 items-center justify-center rounded-full bg-navy">
        <Icon size={60} className="text-accent" aria-hidden="true" />
      </span>
      <h2 className="font-heading text-3xl font-bold text-navy">{title}</h2>
      <div className="flex max-w-md flex-col items-center gap-5 text-text-secondary">{children}</div>
    </div>
  );
}
