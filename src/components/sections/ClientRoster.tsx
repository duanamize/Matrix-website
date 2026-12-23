import type { Client } from "@/content/schemas";

function Row({ clients, hidden = false }: { clients: Client[]; hidden?: boolean }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {clients.map((client) => (
        <li key={client.name} className="flex h-9 shrink-0 items-center">
          {client.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={client.logo.src}
              alt={hidden ? "" : client.name}
              width={client.logo.width}
              height={client.logo.height}
              decoding="async"
              className="h-7 w-auto max-w-32 object-contain opacity-80 grayscale"
            />
          ) : (
            <span className="text-ink-muted text-[0.9375rem] font-semibold tracking-wide whitespace-nowrap">
              {client.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Approved organisations as a slow ticker: a logo where one is on file, otherwise the name
 * typeset. The second row is a decorative copy that makes the loop seamless.
 */
export function ClientRoster({
  label,
  pauseLabel,
  clients,
}: {
  label: string;
  pauseLabel: string;
  clients: Client[];
}) {
  return (
    <section aria-labelledby="clients-title" className="roster border-line bg-surface border-b">
      <div className="sheet py-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 id="clients-title" className="label text-ink-muted">
            {label}
          </h2>
          {/* Moving content needs a way to stop it (WCAG 2.2.2); CSS reads the checkbox. */}
          <label className="marquee-pause label text-ink-muted inline-flex min-h-11 cursor-pointer items-center gap-2">
            <input type="checkbox" className="accent-ink size-4" />
            {pauseLabel}
          </label>
        </div>
        <div className="marquee mt-4">
          <Row clients={clients} />
          <Row clients={clients} hidden />
        </div>
      </div>
    </section>
  );
}
