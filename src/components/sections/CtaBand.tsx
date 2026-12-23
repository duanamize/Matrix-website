import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

/** Closing consultation prompt, framed like a revision box on a drawing. */
export function CtaBand() {
  const { cutClose, cta, contact } = site;
  return (
    <section aria-labelledby="cta-title" className="bg-surface-sunken">
      <div className="sheet py-16 lg:py-20">
        <div className="reveal grid-12 border-ink bg-surface-raised items-end gap-y-8 border-2 p-6 sm:p-10 lg:p-14">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="cta-title" className="text-title">
              {cutClose.title}
            </h2>
            <p className="text-lede text-ink-muted mt-4 max-w-[48ch]">{cutClose.body}</p>
          </div>
          <div className="col-span-12 flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
            <a
              href={contact.phoneHref}
              className="figure inline-flex min-h-12 items-center underline-offset-4 hover:underline"
            >
              <span className="label text-ink-muted mr-3">{cta.call}</span>
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
