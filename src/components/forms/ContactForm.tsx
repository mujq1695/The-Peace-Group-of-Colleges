"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/forms/fields";
import { campuses } from "@/data/campuses";
import { CONTACT_EMAIL } from "@/lib/site";
import { jsonPost, useRequest } from "@/lib/useRequest";
import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  EMPTY_CONTACT,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact/validation";

type Status = "idle" | "submitting" | "success" | "error" | "too-many";

const CAMPUS_OPTIONS = campuses.map(({ slug, name }) => ({ value: slug, label: name }));

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const request = useRequest();

  const field = (name: ContactField) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (value: string) => {
      setValues((current) => ({ ...current, [name]: value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  function showErrors(found: ContactErrors) {
    setErrors(found);
    const first = CONTACT_FIELDS.find((name) => found[name]);
    if (first) document.getElementById(first)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const website = new FormData(event.currentTarget).get("website");
    const found = validateContact(values);
    if (Object.keys(found).length > 0) return showErrors(found);

    setStatus("submitting");
    try {
      const result = await request("/api/contact", jsonPost({ ...values, website }), (response) =>
        response.json()
      );
      if (result.errors) {
        setStatus("idle");
        return showErrors(result.errors);
      }
      if (result.error === "too-many") return setStatus("too-many");
      if (!result.ok) throw new Error(result.error);
      setValues(EMPTY_CONTACT);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-border bg-white p-6 text-center">
        <p className="font-heading text-lg font-bold text-navy">Thank you for reaching out.</p>
        <p className="mt-2 text-sm text-text-secondary">
          Your message has been sent. Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <TextField
          {...field("name")}
          label="Full name"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name}
        />
        <TextField
          {...field("phone")}
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="0342-3131444"
          maxLength={CONTACT_LIMITS.phone}
        />
      </div>
      <TextField
        {...field("email")}
        label="Email address"
        type="email"
        autoComplete="email"
        optional
        maxLength={CONTACT_LIMITS.email}
      />
      <SelectField
        {...field("campus")}
        label="Campus"
        optional
        options={CAMPUS_OPTIONS}
        placeholder="Any campus or head office"
      />
      <TextField
        {...field("message")}
        label="Message"
        rows={5}
        maxLength={CONTACT_LIMITS.message}
      />

      {/* Hidden from people; only bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === "error" || status === "too-many") && (
        <p role="alert" className="text-sm font-medium text-red">
          {status === "too-many"
            ? "Too many messages were sent from this connection. Please wait 15 minutes and try again."
            : `Your message could not be sent. Please try again, or write to ${CONTACT_EMAIL}.`}
        </p>
      )}

      <Button
        type="submit"
        loading={status === "submitting"}
        loadingLabel="Sending..."
        className="self-start"
      >
        Send Message
      </Button>
    </form>
  );
}
