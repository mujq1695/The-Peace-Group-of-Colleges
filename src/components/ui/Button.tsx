import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline-light";

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  type?: never;
};

type ButtonAsButton = BaseProps & {
  href?: never;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Deliberately NOT `accent` — a button's own brand fill must stay the same regardless of
  // what section it's placed in (a bright-gold button on a navy section must still visibly
  // darken on hover, which contextual `accent` would break there).
  primary: "bg-gold text-navy hover:bg-gold-dark",
  secondary: "bg-transparent text-navy border border-navy hover:bg-navy hover:text-white",
  "outline-light": "bg-transparent text-white border border-white/70 hover:bg-white hover:text-navy",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm md:text-base font-semibold tracking-wide transition-colors duration-200";

export default function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} className={classes}>
      {children}
    </button>
  );
}
