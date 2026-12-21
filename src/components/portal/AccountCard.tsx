import type { ReactNode } from "react";
import GoldDivider from "@/components/ui/GoldDivider";

/** The centred card behind sign in, forgotten password and choose a password. */
export default function AccountCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto mt-4 flex max-w-md flex-col gap-4 rounded-lg border border-border bg-white p-6 shadow-sm md:mt-10 md:p-10">
      <h1 className="font-heading text-3xl font-bold text-navy">{title}</h1>
      <GoldDivider align="left" />
      {children}
    </div>
  );
}
