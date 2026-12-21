import Logo from "@/components/ui/Logo";

/** Shown while a screen or list loads. Buttons use their own "Saving..." text instead. */
export default function LogoLoader({
  label = "Loading",
  className = "min-h-[50vh]",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={`logo-loader flex flex-col items-center justify-center gap-14 ${className}`}
    >
      <span className="relative flex h-28 w-28 items-center justify-center">
        <span className="logo-loader-ring" />
        <span className="logo-loader-ring" />
        <span className="logo-loader-ring" />
        <span className="logo-loader-badge relative flex h-24 w-24 items-center justify-center rounded-full bg-white">
          <Logo size={68} />
        </span>
      </span>
      <span className="font-heading text-lg font-bold text-navy">{label}...</span>
    </div>
  );
}
