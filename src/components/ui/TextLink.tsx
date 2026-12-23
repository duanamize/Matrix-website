import Link from "next/link";
import type { ComponentProps } from "react";
import { Arrow } from "./Button";

/** Inline link with a drafting arrow, for "read more" style navigation. */
export function TextLink({ className = "", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`group text-link [.on-inverse_&]:text-on-inverse inline-flex min-h-11 items-center gap-3 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 ${className}`}
      {...props}
    >
      {children}
      <Arrow className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
