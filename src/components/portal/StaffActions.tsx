"use client";

import { useState, useTransition } from "react";
import { changeStaffAccess, sendPasswordLink, type FormState } from "@/app/portal/actions";
import EditStaffForm, { type EditableStaff } from "@/components/portal/EditStaffForm";
import { useFadingState } from "@/components/portal/useFadingState";
import PendingButton from "@/components/ui/PendingButton";

const ACTION = "font-semibold underline underline-offset-4 disabled:text-text-secondary disabled:no-underline";

export default function StaffActions({
  account,
  isActive,
  canChangePosition,
}: {
  account: EditableStaff;
  isActive: boolean;
  canChangePosition: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [result, setResult] = useState<FormState>({});
  const [pending, startTransition] = useTransition();
  const [clicked, setClicked] = useState<"link" | "access">("link");
  const state = useFadingState(result);

  const run = (button: typeof clicked, action: () => Promise<FormState>) => {
    if (pending) return;
    setClicked(button);
    startTransition(async () => {
      try {
        setResult(await action());
      } catch {
        setResult({ error: "That didn't work. Please try again." });
      }
    });
  };

  return (
    <>
      <div className="flex flex-col gap-2 text-sm md:items-end md:text-right">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {isActive && (
            <>
              <button
                type="button"
                aria-expanded={editing}
                onClick={() => setEditing((open) => !open)}
                className={`${ACTION} text-navy`}
              >
                Edit
              </button>
              <PendingButton
                loading={pending && clicked === "link"}
                loadingLabel="Sending..."
                disabled={pending}
                onClick={() => run("link", () => sendPasswordLink(account.id))}
                className={`${ACTION} text-navy`}
              >
                Send password link
              </PendingButton>
            </>
          )}
          <PendingButton
            loading={pending && clicked === "access"}
            loadingLabel={isActive ? "Suspending..." : "Restoring..."}
            disabled={pending}
            onClick={() => {
              const question = `Suspend ${account.name}? They will be signed out at once.`;
              if (isActive && !window.confirm(question)) return;
              setEditing(false);
              run("access", () => changeStaffAccess(account.id, !isActive));
            }}
            className={`${ACTION} ${isActive ? "text-red" : "text-navy"}`}
          >
            {isActive ? "Suspend" : "Restore"}
          </PendingButton>
        </div>
        <p
          role="status"
          className={`empty:hidden md:max-w-64 ${state.error ? "text-red" : "text-text-secondary"}`}
        >
          {!pending && (state.error ?? state.notice)}
        </p>
      </div>
      {editing && (
        <EditStaffForm
          account={account}
          canChangePosition={canChangePosition}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  );
}
