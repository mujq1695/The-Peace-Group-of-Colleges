"use client";

import { useState } from "react";
import { PiDownloadSimpleBold } from "react-icons/pi";
import PendingButton from "@/components/ui/PendingButton";
import { useRequest } from "@/lib/useRequest";

const FORMATS = [
  { format: "xlsx", label: "Excel" },
  { format: "csv", label: "CSV" },
] as const;
type Format = (typeof FORMATS)[number]["format"];

const DOWNLOAD_SECONDS = 60;
const FAILED = "The file could not be made. Please try again.";
const MESSAGES: Record<string, string> = {
  "signed-out": "You have been signed out. Refresh the page to sign in again.",
  "not-allowed": "Your account can't download applications.",
  "too-many": "That's a lot of downloads. Please wait 15 minutes and try again.",
  "too-large": "One file holds up to 5,000 applications. Choose a campus or a status first.",
};

async function readFile(response: Response) {
  if (!response.ok) {
    const { error } = await response.json();
    return { error: MESSAGES[error] ?? FAILED };
  }
  const name = response.headers.get("Content-Disposition")?.match(/filename="([^"]+)"/)?.[1];
  return { name: name ?? "applications", file: await response.blob() };
}

/** Downloads the applications matching `query`, the same filters as in the page's address. */
export default function ExportButtons({ query, count }: { query: string; count: number }) {
  const request = useRequest();
  const [busy, setBusy] = useState<Format | null>(null);
  const [error, setError] = useState("");

  async function download(format: Format) {
    if (busy) return;
    setBusy(format);
    setError("");
    try {
      const url = `/portal/export?format=${format}${query && `&${query}`}`;
      const result = await request(url, {}, readFile, DOWNLOAD_SECONDS);
      if (result.error !== undefined) return setError(result.error);
      const address = URL.createObjectURL(result.file);
      const link = document.createElement("a");
      link.href = address;
      link.download = result.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(address), 60_000);
    } catch {
      setError(FAILED);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex flex-col gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-3">
        <span className="basis-full text-sm text-text-secondary sm:basis-auto">
          Download {count.toLocaleString("en")} {count === 1 ? "application" : "applications"}
        </span>
        {FORMATS.map(({ format, label }) => (
          <PendingButton
            key={format}
            loading={busy === format}
            loadingLabel="Preparing..."
            disabled={busy !== null}
            onClick={() => download(format)}
            className="rounded-md border border-navy bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white disabled:border-border disabled:bg-border disabled:text-text-secondary"
          >
            <PiDownloadSimpleBold size={16} aria-hidden="true" />
            {label}
          </PendingButton>
        ))}
      </div>
      <p role="alert" className="text-sm font-medium text-red empty:hidden">
        {error}
      </p>
    </div>
  );
}
