import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { FounderBlock } from "@/components/sections/FounderBlock";
import { NumberedList } from "@/components/ui/NumberedList";
import { aboutPage as copy } from "@/content/pages";
import { getFounder } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/about" });

export default async function AboutPage() {
  const founder = await getFounder();
  const { columns } = copy.founder;
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.crumb, path: "/about" }]}
        titleBlock={copy.titleBlock}
      />

      <Section id="who" title={copy.who.title}>
        <div className="prose-sheet text-lede">
          {copy.who.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="border-ink mt-12 grid gap-8 border-t-2 pt-6 sm:grid-cols-2">
          {copy.purpose.map((item) => (
            <div key={item.label}>
              <dt className="label text-ink-muted">{item.label}</dt>
              <dd className="mt-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="values" title={copy.values.title} tone="raised">
        <ol className="border-ink border-t-2">
          {copy.values.items.map((value, index) => (
            <li
              key={value.title}
              className="border-line grid grid-cols-[2.75rem_1fr] gap-x-3 border-b py-5 sm:grid-cols-[4rem_1fr]"
            >
              <span className="figure text-ink-muted pt-0.5 text-sm" aria-hidden="true">
                {index + 1}.
              </span>
              <div>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-ink-muted mt-1">{value.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="founder" title={copy.founder.title}>
        <FounderBlock founder={founder}>
          <div className="prose-sheet">
            {founder.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </FounderBlock>
      </Section>

      <Section
        id="career"
        title={copy.founder.careerTitle}
        lede={copy.founder.careerNote}
        layout="stack"
        tone="raised"
      >
        <table className="border-ink w-full border-collapse border-t-2 text-left">
          <caption className="sr-only">{copy.founder.careerTitle}</caption>
          <thead className="max-md:sr-only">
            <tr className="label border-line-strong text-ink-muted border-b">
              <th scope="col" className="w-[16%] py-2.5 pr-4 font-medium">
                {columns.period}
              </th>
              <th scope="col" className="w-[38%] py-2.5 pr-4 font-medium">
                {columns.organisation}
              </th>
              <th scope="col" className="py-2.5 font-medium">
                {columns.summary}
              </th>
            </tr>
          </thead>
          <tbody>
            {founder.career.map((entry) => (
              <tr
                key={entry.period}
                className="border-line border-b align-top max-md:block max-md:py-4"
              >
                <td className="figure py-4 pr-4 text-sm max-md:block max-md:py-0">
                  {entry.period}
                  {entry.current ? (
                    <span className="label mt-1 flex items-center gap-2 max-md:ml-3 max-md:inline-flex">
                      <span aria-hidden="true" className="bg-status h-2 w-2 rounded-full" />
                      {copy.founder.currentLabel}
                    </span>
                  ) : null}
                </td>
                <th scope="row" className="py-4 pr-4 font-normal max-md:block max-md:py-1">
                  <span className="block font-semibold">{entry.organisation}</span>
                  <span className="text-ink-muted block text-sm">{entry.role}</span>
                </th>
                <td className="text-ink-muted py-4 max-md:block max-md:py-0">{entry.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="credentials" title={copy.founder.credentialsTitle}>
        <dl className="border-ink border-t-2">
          {founder.credentials.map((credential) => (
            <div
              key={credential.code + credential.name}
              className="border-line grid grid-cols-[4.5rem_1fr] gap-x-4 border-b py-4"
            >
              <dt className="figure text-link pt-0.5 text-sm font-medium">{credential.code}</dt>
              <dd>
                <span className="block font-semibold">{credential.name}</span>
                <span className="text-ink-muted block text-sm">{credential.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {founder.competencies.map((group) => (
            <div key={group.title}>
              <h3 className="label text-ink-muted mb-3">{group.title}</h3>
              <NumberedList items={group.items} />
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
