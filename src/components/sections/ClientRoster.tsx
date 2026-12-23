import type { Client } from "@/content/schemas";

/** Approved organisations: a logo where one is on file, otherwise the name typeset. */
export function ClientRoster({ label, clients }: { label: string; clients: Client[] }) {
  return (
    <section aria-labelledby="clients-title" className="border-line bg-surface border-b">
      <div className="sheet py-10">
        <h2 id="clients-title" className="label text-ink-muted">
          {label}
        </h2>
        <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
          {clients.map((client) => (
            <li key={client.name} className="flex h-9 items-center">
              {client.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={client.logo.src}
                  alt={client.name}
                  width={client.logo.width}
                  height={client.logo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto max-w-32 object-contain opacity-80 grayscale"
                />
              ) : (
                <span className="text-ink-muted text-[0.9375rem] font-semibold tracking-wide">
                  {client.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
