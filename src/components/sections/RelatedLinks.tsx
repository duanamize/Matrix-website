import Link from "next/link";
import { Arrow } from "@/components/ui/Button";

/** Sidebar list of related pages on service, discipline and project detail pages. */
export function RelatedLinks({
  title,
  note,
  links,
}: {
  title: string;
  note?: string;
  links: { href: string; label: string; code?: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <div>
      <h2 className="label text-ink-muted">{title}</h2>
      {note ? <p className="text-ink-muted mt-1 text-sm">{note}</p> : null}
      <ul className="border-ink mt-3 border-t-2">
        {links.map((link) => (
          <li key={link.href} className="border-line border-b">
            <Link
              href={link.href}
              className="group hover:bg-surface-sunken flex min-h-12 items-center gap-3 py-2.5"
            >
              {link.code ? (
                <span className="figure text-link w-10 shrink-0 text-sm" aria-hidden="true">
                  {link.code}
                </span>
              ) : null}
              <span className="flex-1 font-medium">{link.label}</span>
              <Arrow className="shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
