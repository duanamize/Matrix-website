import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { contactPage as copy } from "@/content/pages";
import { site } from "@/content/site";
import { ContactForm } from "@/features/contact/ContactForm";
import { getFounder } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/contact" });

export default async function ContactPage() {
  const founder = await getFounder();
  const { contact, ui } = site;
  const rows = [
    {
      label: ui.phone,
      value: (
        <a href={contact.phoneHref} className="figure link text-lg">
          {contact.phoneDisplay}
        </a>
      ),
    },
    {
      label: ui.email,
      value: (
        <a href={`mailto:${contact.email}`} className="link break-all">
          {contact.email}
        </a>
      ),
    },
    {
      label: ui.office,
      value: (
        <>
          <address className="not-italic">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={contact.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-1 inline-flex min-h-11 items-center"
          >
            {copy.mapLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </>
      ),
    },
    {
      label: ui.linkedin,
      value: (
        <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="link">
          {founder.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.crumb, path: "/contact" }]}
        titleBlock={[
          { label: ui.phone, value: contact.phoneDisplay },
          { label: ui.office, value: `${contact.locality}, India` },
        ]}
      />
      <div className="sheet grid-12 gap-y-14 py-14 lg:py-20">
        <section aria-labelledby="form-title" className="col-span-12 lg:col-span-7">
          <h2 id="form-title" className="text-heading mb-6">
            {copy.form.title}
          </h2>
          <ContactForm copy={copy.form} contact={contact} />
        </section>
        <section
          aria-labelledby="details-title"
          className="col-span-12 lg:col-span-4 lg:col-start-9"
        >
          <h2 id="details-title" className="text-heading">
            {copy.detailsTitle}
          </h2>
          <p className="text-ink-muted mt-3">{copy.response}</p>
          <dl className="border-ink mt-6 border-t-2">
            {rows.map((row) => (
              <div key={row.label} className="border-line border-b py-4">
                <dt className="label text-ink-muted">{row.label}</dt>
                <dd className="mt-1.5">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Section id="faq" title={copy.faq.title} tone="raised">
        <div className="border-ink border-t-2">
          {copy.faq.items.map((item) => (
            <details key={item.q} className="group border-line border-b">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="figure text-xl group-open:hidden">
                  +
                </span>
                <span aria-hidden="true" className="figure hidden text-xl group-open:inline">
                  −
                </span>
              </summary>
              <p className="text-ink-muted max-w-[62ch] pb-5">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
