export default function PlaceholderImage({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-navy ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.04)_0px,rgba(255,255,255,0.04)_2px,transparent_2px,transparent_14px)]" />
      <span className="relative z-10 px-4 text-center text-xs md:text-sm font-semibold uppercase tracking-[0.1em] text-white/70">
        {label}
      </span>
    </div>
  );
}
