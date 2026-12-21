import { useState, useTransition, type FormEvent } from "react";
import type { FormState } from "@/app/portal/actions";

/**
 * Sends a form to a server action and keeps its result. Fields are controlled by the caller, so
 * what was typed survives an error. `edited` clears the last result once someone types again.
 */
export function usePortalForm(
  action: (form: FormData) => Promise<FormState>,
  onSuccess?: () => void
) {
  const [state, setState] = useState<FormState>({});
  const [pending, startTransition] = useTransition();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const result = await action(form);
        setState(result);
        if (result.notice) onSuccess?.();
      } catch {
        setState({ error: "That could not be saved. Check your connection and try again." });
      }
    });
  }

  const edited = () => setState((current) => (current.error || current.notice ? {} : current));
  return { state, pending, onSubmit, edited };
}
