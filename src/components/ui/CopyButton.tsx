"use client";

import { useState, type MouseEvent } from "react";
import { PiCopy, PiCheck } from "react-icons/pi";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fail silently, the value is
      // still visible and selectable by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex shrink-0 items-center justify-center rounded p-1 text-text-secondary transition-colors hover:text-accent"
    >
      {copied ? (
        <PiCheck size={13} className="text-accent" aria-hidden="true" />
      ) : (
        <PiCopy size={13} aria-hidden="true" />
      )}
    </button>
  );
}
