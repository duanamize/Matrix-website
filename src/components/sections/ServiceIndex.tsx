import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import type { Service } from "@/content/schemas";

/** Service lines as numbered rows, like entries in a drawing register. */
export function ServiceIndex({ services }: { services: Service[] }) {
  return (
    <ol className="reveal-kids border-ink border-t-2">
      {services.map((service) => (
        <li key={service.slug} className="border-line border-b">
          <Link
            href={`/services/${service.slug}`}
            className="group hover:bg-surface-sunken grid grid-cols-[2.75rem_1fr_auto] items-start gap-x-3 py-6 sm:grid-cols-[4rem_1fr_auto] sm:px-3"
          >
            <span className="figure text-ink-muted pt-1 text-sm" aria-hidden="true">
              {service.number}
            </span>
            <span>
              <span className="text-heading block font-semibold [font-stretch:112%]">
                {service.shortTitle}
              </span>
              <span className="text-ink-muted mt-2 block max-w-[60ch]">{service.summary}</span>
            </span>
            <Arrow className="text-ink mt-2.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
