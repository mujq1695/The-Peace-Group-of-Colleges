"use client";

import { useState } from "react";
import { editStaff } from "@/app/portal/actions";
import { TextField } from "@/components/forms/fields";
import FormMessage from "@/components/portal/FormMessage";
import PositionFields from "@/components/portal/PositionFields";
import { usePortalForm } from "@/components/portal/usePortalForm";
import Button from "@/components/ui/Button";

export type EditableStaff = {
  id: string;
  name: string;
  email: string;
  role: string;
  campusSlug: string | null;
  hasPassword: boolean;
};

export default function EditStaffForm({
  account,
  canChangePosition,
  onClose,
}: {
  account: EditableStaff;
  canChangePosition: boolean;
  onClose: () => void;
}) {
  const [values, setValues] = useState({
    name: account.name,
    email: account.email,
    role: account.role,
    campusSlug: account.campusSlug ?? "",
  });
  const { state, pending, onSubmit, edited } = usePortalForm((form) => editStaff(account.id, form));
  const idPrefix = `staff-${account.id}-`;

  const change = (name: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    edited();
  };

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="flex basis-full flex-col gap-5 rounded-md border border-border bg-background p-4 md:p-5"
    >
      <div className="grid items-start gap-5 md:grid-cols-2">
        <TextField
          id={`${idPrefix}name`}
          name="name"
          label="Full name"
          value={values.name}
          onChange={(value) => change("name", value)}
          maxLength={80}
        />
        <TextField
          id={`${idPrefix}email`}
          name="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={(value) => change("email", value)}
          hint={
            account.hasPassword
              ? "A new email must be confirmed from that inbox before it works."
              : "A new invitation goes to the new email."
          }
          maxLength={120}
        />
        {canChangePosition && (
          <PositionFields
            idPrefix={idPrefix}
            role={values.role}
            campusSlug={values.campusSlug}
            onChange={change}
          />
        )}
      </div>
      <FormMessage state={state} />
      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" loading={pending} loadingLabel="Saving...">
          Save Changes
        </Button>
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-navy underline underline-offset-4"
        >
          Close
        </button>
      </div>
    </form>
  );
}
