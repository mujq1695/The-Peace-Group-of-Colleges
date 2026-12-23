"use client";

import { useState } from "react";
import { updateStatus } from "@/app/portal/actions";
import { SelectField, TextField } from "@/components/forms/fields";
import FormMessage from "@/components/portal/FormMessage";
import { usePortalForm } from "@/components/portal/usePortalForm";
import Button from "@/components/ui/Button";
import { applicationStatuses } from "@/data/applicationStatus";
import { STAFF_STATUSES, type ApplicationStatus } from "@/lib/applications/types";
import { MESSAGE_LIMIT } from "@/lib/portal/rules";

const EMPTY = { status: "", message: "", note: "" };

export default function StatusForm({
  reference,
  status,
  hasEmail,
}: {
  reference: string;
  status: ApplicationStatus;
  hasEmail: boolean;
}) {
  const [values, setValues] = useState(EMPTY);
  const { state, pending, onSubmit, edited } = usePortalForm(
    (form) => updateStatus(reference, status, form),
    () => setValues(EMPTY)
  );

  const field = (name: keyof typeof EMPTY) => ({
    name,
    value: values[name],
    onChange: (value: string) => {
      setValues((current) => ({ ...current, [name]: value }));
      edited();
    },
  });

  return (
    <form method="post" onSubmit={onSubmit} className="mt-4 flex flex-col gap-5">
      <SelectField
        {...field("status")}
        label="New status"
        placeholder="Choose a status"
        options={STAFF_STATUSES.map((value) => ({
          value,
          label: applicationStatuses[value].label + (value === status ? " (current)" : ""),
        }))}
      />
      <TextField
        {...field("message")}
        label="Message to the family"
        hint="Shown in the email and on their tracking page, for example a test date and time."
        rows={3}
        maxLength={MESSAGE_LIMIT}
        optional
      />
      <TextField
        {...field("note")}
        label="Staff note"
        hint="Only staff can see this."
        rows={2}
        maxLength={MESSAGE_LIMIT}
        optional
      />
      {hasEmail ? (
        <label className="flex items-center gap-3 text-sm text-charcoal">
          <input
            type="checkbox"
            name="notify"
            value="yes"
            defaultChecked
            className="h-4 w-4 accent-navy"
          />
          Email the family about this change
        </label>
      ) : (
        <>
          <input type="hidden" name="notify" value="yes" />
          <p className="text-sm text-text-secondary">
            This family gave no email address, so please call them.
          </p>
        </>
      )}
      <FormMessage state={state} />
      <Button type="submit" loading={pending} loadingLabel="Saving...">
        Save Status
      </Button>
    </form>
  );
}
