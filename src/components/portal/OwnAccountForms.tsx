"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  changeOwnEmail,
  updateOwnName,
  updateOwnPassword,
  type FormState,
} from "@/app/portal/actions";
import { TextField } from "@/components/forms/fields";
import FormMessage from "@/components/portal/FormMessage";
import { usePortalForm } from "@/components/portal/usePortalForm";
import Button from "@/components/ui/Button";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "@/lib/portal/rules";

function Card({
  title,
  button,
  state,
  pending,
  onSubmit,
  children,
}: {
  title: string;
  button: string;
  state: FormState;
  pending: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
}) {
  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-lg border border-border bg-white p-5 md:p-6"
    >
      <h2 className="font-heading text-xl font-bold text-navy">{title}</h2>
      {children}
      <FormMessage state={state} />
      <Button type="submit" loading={pending} loadingLabel="Saving..." className="self-start">
        {button}
      </Button>
    </form>
  );
}

export function NameForm({ name }: { name: string }) {
  const [value, setValue] = useState(name);
  const { edited, ...form } = usePortalForm(updateOwnName);
  return (
    <Card title="Your name" button="Save Name" {...form}>
      <TextField
        name="name"
        label="Full name"
        value={value}
        onChange={(next) => {
          setValue(next);
          edited();
        }}
        autoComplete="name"
        maxLength={80}
      />
    </Card>
  );
}

const NO_EMAIL = { email: "", reason: "" };

export function EmailForm({ needsApproval }: { needsApproval: boolean }) {
  const [values, setValues] = useState(NO_EMAIL);
  const { edited, ...form } = usePortalForm(changeOwnEmail, () => setValues(NO_EMAIL));
  const change = (name: keyof typeof NO_EMAIL) => (value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    edited();
  };
  return (
    <Card
      title="Change your email"
      button={needsApproval ? "Send Request" : "Send Confirmation"}
      {...form}
    >
      <TextField
        name="email"
        label="New email"
        type="email"
        value={values.email}
        onChange={change("email")}
        hint={`${
          needsApproval
            ? "Your admin approves it, then you confirm it from the new inbox."
            : "You confirm it from the new inbox."
        } Until then your old email keeps working.`}
        maxLength={120}
      />
      {needsApproval && (
        <TextField
          name="reason"
          label="Reason"
          value={values.reason}
          onChange={change("reason")}
          maxLength={300}
          optional
        />
      )}
    </Card>
  );
}

const NO_PASSWORDS = { current: "", password: "", confirm: "" };

export function PasswordForm() {
  const [values, setValues] = useState(NO_PASSWORDS);
  const { edited, ...form } = usePortalForm(updateOwnPassword, () => setValues(NO_PASSWORDS));
  const field = (name: keyof typeof NO_PASSWORDS) => ({
    name,
    type: "password" as const,
    value: values[name],
    onChange: (value: string) => {
      setValues((current) => ({ ...current, [name]: value }));
      edited();
    },
    maxLength: MAX_PASSWORD_LENGTH,
  });
  return (
    <Card title="Change your password" button="Change Password" {...form}>
      <TextField {...field("current")} label="Current password" autoComplete="current-password" />
      <TextField
        {...field("password")}
        label="New password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        autoComplete="new-password"
      />
      <TextField {...field("confirm")} label="Type it again" autoComplete="new-password" />
    </Card>
  );
}
