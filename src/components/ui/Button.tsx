import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-xs px-6 text-[0.9375rem] font-semibold tracking-wide transition-colors";

const variants = {
  // Orange is reserved for the main call to action.
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-surface",
  inverse: "border border-on-inverse text-on-inverse hover:bg-on-inverse hover:text-inverse",
} as const;

type Variant = keyof typeof variants;

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type Props = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className = "", children, ...props }: Props) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
      <Arrow className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 10"
      className={`h-2.5 w-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M0 5h18M14 1l4 4-4 4" />
    </svg>
  );
}
