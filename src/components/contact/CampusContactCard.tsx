import CopyButton from "@/components/ui/CopyButton";
import type { Campus } from "@/lib/types";

export default function CampusContactCard({ campus }: { campus: Campus }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-background p-4">
      <p className="font-heading text-sm font-bold text-navy">{campus.name}</p>
      {campus.contact.phone.map((phone) => (
        <div key={phone} className="flex items-center justify-between gap-2">
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
            className="truncate text-sm text-text-secondary hover:text-accent"
          >
            {phone}
          </a>
          <CopyButton value={phone} label="phone number" />
        </div>
      ))}
      {campus.contact.email && (
        <div className="flex items-center justify-between gap-2">
          <a
            href={`mailto:${campus.contact.email}`}
            className="truncate text-sm text-text-secondary hover:text-accent"
          >
            {campus.contact.email}
          </a>
          <CopyButton value={campus.contact.email} label="email address" />
        </div>
      )}
    </div>
  );
}
