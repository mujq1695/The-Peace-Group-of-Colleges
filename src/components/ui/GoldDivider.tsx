export default function GoldDivider({
  align = "center",
}: {
  align?: "left" | "center";
}) {
  // Always `accent` — resolves to bright gold on navy/charcoal sections and the legible
  // accent on light ones automatically, via the ancestor `.on-dark` marker class.
  return (
    <div
      className={`flex items-center gap-3 ${align === "center" ? "justify-center" : "justify-start"}`}
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-accent" />
      <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
      <span className="h-px w-10 bg-accent" />
    </div>
  );
}
