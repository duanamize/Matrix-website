import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { notFoundPage as copy } from "@/content/pages";

export const metadata: Metadata = { title: copy.title };

export default function NotFound() {
  return (
    <div className="sheet grid-12 py-20 lg:py-28">
      <div className="col-span-12 lg:col-span-8">
        <SheetLabel code={copy.sheet}>404</SheetLabel>
        <h1 className="text-display mt-6">{copy.title}</h1>
        <p className="text-lede text-ink-muted mt-6 max-w-[52ch]">{copy.lede}</p>
        <ul className="border-ink mt-10 max-w-md border-t-2">
          {copy.links.map((link) => (
            <li key={link.href} className="border-line border-b">
              <Link
                href={link.href}
                className="group hover:bg-surface-sunken flex min-h-14 items-center justify-between font-semibold"
              >
                {link.label}
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
