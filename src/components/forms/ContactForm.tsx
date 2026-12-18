"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-border bg-white p-6 text-center">
        <p className="font-heading text-lg font-bold text-navy">Thank you for reaching out.</p>
        <p className="mt-2 text-sm text-text-secondary">
          Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-semibold text-navy">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="rounded-md border border-border px-4 py-3 text-sm focus:border-accent focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-sm font-semibold text-navy">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="rounded-md border border-border px-4 py-3 text-sm focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-semibold text-navy">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="rounded-md border border-border px-4 py-3 text-sm focus:border-accent focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="campus" className="text-sm font-semibold text-navy">
          Campus of Interest
        </label>
        <input
          id="campus"
          name="campus"
          type="text"
          placeholder="e.g. Abbottabad Hill Campus"
          className="rounded-md border border-border px-4 py-3 text-sm focus:border-accent focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="rounded-md border border-border px-4 py-3 text-sm focus:border-accent focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <Button type="submit" className="self-start">
        {status === "submitting" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
