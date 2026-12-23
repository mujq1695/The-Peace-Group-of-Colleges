"use client";

import { useState, useTransition } from "react";
import { decideRequest, type FormState } from "@/app/portal/actions";
import FormMessage from "@/components/portal/FormMessage";
import PendingButton from "@/components/ui/PendingButton";

type Request = { id: string; name: string; email: string; newEmail: string; reason: string | null };

const BUTTON =
  "rounded-md border px-4 py-2 text-sm font-semibold disabled:border-border disabled:bg-border disabled:text-text-secondary";

/** Staff who asked to change their sign-in email. */
export default function EmailRequests({ requests }: { requests: Request[] }) {
  const [state, setState] = useState<FormState>({});
  const [pending, startTransition] = useTransition();
  const [clicked, setClicked] = useState({ id: "", approve: false });

  const decide = (id: string, approve: boolean) => {
    if (pending) return;
    setClicked({ id, approve });
    startTransition(async () => {
      try {
        setState(await decideRequest(id, approve));
      } catch {
        setState({ error: "That didn't work. Please try again." });
      }
    });
  };
  const isBusy = (id: string, approve: boolean) =>
    pending && clicked.id === id && clicked.approve === approve;

  return (
    <div className="flex flex-col gap-4 [&:not(:has(p))]:hidden">
      <FormMessage state={state} />
      {requests.length > 0 && (
        <section className="rounded-lg border-2 border-gold bg-white p-4 md:p-5">
          <h2 className="font-heading text-xl font-bold text-navy">
            Waiting for approval ({requests.length})
          </h2>
          <ul className="mt-2 divide-y divide-border">
            {requests.map((request) => (
              <li
                key={request.id}
                className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-6"
              >
                <div className="min-w-0 flex-1 break-words text-sm">
                  <p className="text-base font-semibold text-navy">{request.name}</p>
                  <p className="text-text-secondary">Now: {request.email}</p>
                  <p className="text-charcoal">
                    Wants: <strong>{request.newEmail}</strong>
                  </p>
                  {request.reason && <p className="mt-1 text-charcoal">{request.reason}</p>}
                </div>
                <div className="flex gap-3">
                  <PendingButton
                    loading={isBusy(request.id, true)}
                    loadingLabel="Approving..."
                    disabled={pending}
                    onClick={() => decide(request.id, true)}
                    className={`${BUTTON} border-navy bg-navy text-white`}
                  >
                    Approve
                  </PendingButton>
                  <PendingButton
                    loading={isBusy(request.id, false)}
                    loadingLabel="Rejecting..."
                    disabled={pending}
                    onClick={() => decide(request.id, false)}
                    className={`${BUTTON} border-red text-red`}
                  >
                    Reject
                  </PendingButton>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
