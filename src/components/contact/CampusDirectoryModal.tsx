"use client";

import { useEffect } from "react";
import { PiX } from "react-icons/pi";
import CampusContactCard from "@/components/contact/CampusContactCard";
import type { Campus } from "@/lib/types";

export default function CampusDirectoryModal({
  campuses,
  onClose,
}: {
  campuses: Campus[];
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex justify-center px-4 py-24">
      <div
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-fit w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-heading text-lg font-bold text-navy">All Campus Contacts</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close campus directory"
            className="flex items-center justify-center rounded-md p-1.5 text-text-secondary transition-colors hover:bg-background hover:text-navy"
          >
            <PiX size={20} />
          </button>
        </div>

        <div className="grid max-h-[70vh] grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
          {campuses.map((campus) => (
            <CampusContactCard key={campus.slug} campus={campus} />
          ))}
        </div>
      </div>
    </div>
  );
}
