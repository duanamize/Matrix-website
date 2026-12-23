import type { Founder } from "@/content/schemas";
import { site } from "@/content/site";

/** Founder portrait and identity, laid out like the approval box of a drawing. */
export function FounderBlock({
  founder,
  children,
}: {
  founder: Founder;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-[10rem_1fr]">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={founder.photo.src}
          alt={founder.photo.alt}
          width={founder.photo.width}
          height={founder.photo.height}
          loading="lazy"
          decoding="async"
          className="border-ink aspect-square w-40 border object-cover"
        />
      </div>
      <div>
        <p className="text-heading font-semibold [font-stretch:112%]">{founder.name}</p>
        <p className="label text-ink-muted mt-2">
          {founder.role} · {founder.descriptors.join(" · ")}
        </p>
        <div className="mt-5 max-w-[62ch]">{children}</div>
        <p className="mt-5">
          <a
            href={founder.linkedin}
            rel="noopener noreferrer"
            target="_blank"
            className="link inline-flex min-h-11 items-center font-semibold"
          >
            {site.ui.linkedin}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </div>
  );
}
