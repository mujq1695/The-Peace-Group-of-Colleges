"use client";

import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import {
  confirmEmail,
  requestPasswordReset,
  setPassword,
  signIn,
  type FormState,
} from "@/app/portal/actions";
import FormMessage from "@/components/portal/FormMessage";
import Button from "@/components/ui/Button";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "@/lib/portal/rules";

type Action = (state: FormState, form: FormData) => Promise<FormState>;

// These use `action` rather than onSubmit so a password can never end up in the page's address if
// the form is sent before the page has finished loading.
function AccountForm({
  action,
  button,
  children,
  footer,
}: {
  action: Action;
  button: string;
  children: (state: FormState) => ReactNode;
  footer?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="flex flex-col gap-5">
      {state.notice ? (
        // This replaces the form, so unlike other notices it stays.
        <p role="status" className="rounded-md border border-navy bg-navy/5 p-4 text-charcoal">
          {state.notice}
        </p>
      ) : (
        <>
          <FormMessage state={state} />
          {children(state)}
          <Button type="submit" loading={pending}>
            {button}
          </Button>
        </>
      )}
      {footer}
    </form>
  );
}

function Field({
  name,
  label,
  hint,
  ...input
}: {
  name: string;
  label: string;
  hint?: string;
  type: "email" | "password";
  autoComplete: string;
  defaultValue?: string;
  maxLength: number;
  minLength?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold text-navy">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        aria-describedby={hint && `${name}-hint`}
        className="w-full rounded-md border border-text-secondary/50 bg-white px-4 py-3 text-base text-charcoal hover:border-navy"
        {...input}
      />
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-text-secondary">
          {hint}
        </p>
      )}
    </div>
  );
}

const LINK = "text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent";

export function SignInForm() {
  return (
    <AccountForm
      action={signIn}
      button="Sign In"
      footer={
        <Link href="/portal/forgot" className={LINK}>
          Forgot your password?
        </Link>
      }
    >
      {(state) => (
        <>
          <Field
            name="email"
            label="Email"
            type="email"
            autoComplete="username"
            defaultValue={state.email}
            maxLength={120}
          />
          <Field
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            maxLength={MAX_PASSWORD_LENGTH}
          />
        </>
      )}
    </AccountForm>
  );
}

export function ForgotPasswordForm() {
  return (
    <AccountForm
      action={requestPasswordReset}
      button="Email Me a Link"
      footer={
        <Link href="/portal/login" className={LINK}>
          Back to sign in
        </Link>
      }
    >
      {(state) => (
        <Field
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
          defaultValue={state.email}
          maxLength={120}
        />
      )}
    </AccountForm>
  );
}

export function SetPasswordForm({ token }: { token: string }) {
  return (
    <AccountForm
      action={setPassword}
      button="Save Password"
      footer={
        <Link href="/portal/forgot" className={LINK}>
          Get a new link
        </Link>
      }
    >
      {() => (
        <>
          <input type="hidden" name="token" value={token} />
          <Field
            name="password"
            label="New password"
            hint={`At least ${MIN_PASSWORD_LENGTH} characters. A few unrelated words work well.`}
            type="password"
            autoComplete="new-password"
            minLength={MIN_PASSWORD_LENGTH}
            maxLength={MAX_PASSWORD_LENGTH}
          />
          <Field
            name="confirm"
            label="Type it again"
            type="password"
            autoComplete="new-password"
            maxLength={MAX_PASSWORD_LENGTH}
          />
        </>
      )}
    </AccountForm>
  );
}

export function ConfirmEmailForm({ token }: { token: string }) {
  return (
    <AccountForm
      action={confirmEmail}
      button="Confirm This Email"
      footer={
        <Link href="/portal/login" className={LINK}>
          Go to sign in
        </Link>
      }
    >
      {() => (
        <>
          <input type="hidden" name="token" value={token} />
          <p className="text-text-secondary">
            Press the button to use this address for signing in to the staff portal.
          </p>
        </>
      )}
    </AccountForm>
  );
}
