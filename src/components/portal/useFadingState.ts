import { useEffect, useState } from "react";
import type { FormState } from "@/app/portal/actions";

const NOTICE_MS = 60_000;

/** A form's result, dropped after a minute if it was good news. Errors stay until the next try. */
export function useFadingState(state: FormState): FormState {
  const [faded, setFaded] = useState<FormState | null>(null);

  useEffect(() => {
    if (!state.notice) return;
    const timer = setTimeout(() => setFaded(state), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [state]);

  return faded === state ? {} : state;
}
