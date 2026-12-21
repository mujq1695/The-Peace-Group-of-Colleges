"use client";

import { PiCheckCircle, PiWarningCircle } from "react-icons/pi";
import type { FormState } from "@/app/portal/actions";
import { useFadingState } from "@/components/portal/useFadingState";

/** The result of a portal form. Good news fades after a minute; errors stay. */
export default function FormMessage({ state: result }: { state: FormState }) {
  const state = useFadingState(result);
  return (
    <div role={state.error ? "alert" : "status"} className="empty:hidden">
      {(state.error || state.notice) && (
        <p
          className={`flex items-start gap-2 rounded-md border p-4 text-sm text-charcoal ${
            state.error ? "border-red bg-red/5" : "border-navy bg-navy/5"
          }`}
        >
          {state.error ? (
            <PiWarningCircle size={20} className="shrink-0 text-red" aria-hidden="true" />
          ) : (
            <PiCheckCircle size={20} className="shrink-0 text-navy" aria-hidden="true" />
          )}
          {state.error ?? state.notice}
        </p>
      )}
    </div>
  );
}
