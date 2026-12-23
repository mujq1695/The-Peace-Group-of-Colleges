"use client";

import { useState } from "react";
import { addStaff } from "@/app/portal/actions";
import { TextField } from "@/components/forms/fields";
import FormMessage from "@/components/portal/FormMessage";
import PositionFields from "@/components/portal/PositionFields";
import { usePortalForm } from "@/components/portal/usePortalForm";
import Button from "@/components/ui/Button";

const EMPTY = { name: "", email: "", role: "", campusSlug: "" };

/** `campusName` is null for a super admin, who can choose any role and campus. */
export default function AddStaffForm({ campusName }: { campusName: string | null }) {
  const [values, setValues] = useState(EMPTY);
  const { state, pending, onSubmit, edited } = usePortalForm(addStaff, () => setValues(EMPTY));

  const change = (name: keyof typeof EMPTY, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    edited();
  };

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-lg border border-border bg-white p-5 md:p-6"
    >
      <h2 className="font-heading text-xl font-bold text-navy">Add a staff account</h2>
      <TextField
        name="name"
        label="Full name"
        value={values.name}
        onChange={(value) => change("name", value)}
        maxLength={80}
      />
      <TextField
        name="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={(value) => change("email", value)}
        hint="They get a link here to choose their password."
        maxLength={120}
      />
      {campusName === null ? (
        <PositionFields role={values.role} campusSlug={values.campusSlug} onChange={change} />
      ) : (
        <p className="text-sm text-text-secondary">
          They will be an admissions officer for {campusName}.
        </p>
      )}
      <FormMessage state={state} />
      <Button type="submit" loading={pending} loadingLabel="Sending...">
        Create and Send Link
      </Button>
    </form>
  );
}
