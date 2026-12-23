import Link from "next/link";
import type { Discipline } from "@/content/schemas";

/** The eight technical disciplines, each keyed by its drawing-series code. */
export function DisciplineIndex({
  disciplines,
  detailed = false,
}: {
  disciplines: Discipline[];
  detailed?: boolean;
}) {
  return (
    <ul className="reveal-kids border-line-strong grid border-t border-l sm:grid-cols-2">
      {disciplines.map((discipline) => (
        <li key={discipline.slug} className="border-line-strong border-r border-b">
          <Link
            href={`/services/disciplines/${discipline.slug}`}
            className="hover:bg-surface-sunken flex h-full min-h-16 items-start gap-4 p-4"
          >
            <span
              className="figure text-link w-11 shrink-0 pt-0.5 text-sm font-medium"
              aria-hidden="true"
            >
              {discipline.code}
            </span>
            <span>
              <span className="block font-semibold">{discipline.title}</span>
              {detailed ? (
                <span className="text-ink-muted mt-1 block text-sm">{discipline.summary}</span>
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
