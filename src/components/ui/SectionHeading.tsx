import GoldDivider from "@/components/ui/GoldDivider";
import Logo from "@/components/ui/Logo";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  showMark?: boolean;
  as?: "h1" | "h2";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  showMark = false,
  as = "h2",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";
  const Heading = as;

  return (
    <div data-reveal className={`flex flex-col gap-4 ${alignClasses}`}>
      {showMark && <Logo size={40} />}
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent md:text-sm">
          {eyebrow}
        </span>
      )}
      <Heading
        className={`font-heading text-3xl md:text-5xl font-bold ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </Heading>
      <GoldDivider align={align} />
      {description && (
        <p
          className={`max-w-2xl text-base md:text-lg ${
            light ? "text-white/80" : "text-text-secondary"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
