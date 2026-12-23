import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { Arrow } from "@/components/ui/Button";
import { NumberedList } from "@/components/ui/NumberedList";
import { Schedule } from "@/components/ui/Schedule";
import { cutaway, processPage as copy } from "@/content/pages";
import { getLifecycle } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/process" });

export default async function ProcessPage() {
  const { stages, stageOneExample } = await getLifecycle();
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.crumb, path: "/process" }]}
        titleBlock={copy.titleBlock}
      />

      <Section id="engage" title={copy.engage.title} layout="stack">
        <ol className="border-ink grid border-t-2 sm:grid-cols-2 lg:grid-cols-4">
          {copy.engage.steps.map((step, index) => (
            <li key={step.title} className="border-line border-b py-6 sm:pr-8 lg:border-b-0">
              <span className="figure text-ink-muted text-sm" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-ink-muted mt-2">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section aria-labelledby="stages-title" className="border-line bg-surface-raised border-b">
        <div className="sheet py-16 lg:py-24">
          <h2 id="stages-title" className="text-title">
            {copy.stages.title}
          </h2>
          <ol className="mt-10">
            {stages.map((stage) => (
              <li
                key={stage.id}
                id={`stage-${stage.id}`}
                className="grid-12 border-ink gap-y-6 border-t-2 py-10"
              >
                <div className="col-span-12 lg:col-span-4">
                  <p
                    className="figure text-[clamp(3rem,2rem+4vw,5rem)] leading-none font-medium"
                    aria-hidden="true"
                  >
                    {stage.number}
                  </p>
                  <h3 className="text-heading mt-4">
                    <span className="sr-only">
                      {cutaway.stageLabel} {stage.number}:{" "}
                    </span>
                    {stage.title}
                  </h3>
                  <p className="text-ink-muted mt-3">{stage.summary}</p>
                  <p className="border-accent mt-5 border-l-4 py-1 pl-4">
                    <span className="label text-ink-muted block">{copy.stages.gateLabel}</span>
                    <span className="font-semibold">{stage.gate}</span>
                  </p>
                  <Link
                    href={stage.link.href}
                    className="link mt-4 inline-flex min-h-11 items-center gap-3 font-semibold"
                  >
                    {stage.link.label}
                    <Arrow />
                  </Link>
                </div>
                <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                  <h4 className="label text-ink-muted mb-3">{copy.stages.activitiesLabel}</h4>
                  <NumberedList items={stage.activities} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section
        id="stage-1-deliverables"
        title={stageOneExample.title}
        lede={stageOneExample.intro}
        layout="stack"
      >
        <div className="flex flex-col gap-4">
          {stageOneExample.groups.map((group, index) => (
            <details
              key={group.title}
              open={index === 0}
              className="group border-line-strong bg-surface-raised border"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 sm:px-6 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-lg font-semibold">{group.title}</span>
                  <span className="text-ink-muted block text-sm">{group.summary}</span>
                </span>
                <span aria-hidden="true" className="figure text-xl group-open:hidden">
                  +
                </span>
                <span aria-hidden="true" className="figure hidden text-xl group-open:inline">
                  −
                </span>
              </summary>
              <div className="px-4 pb-6 sm:px-6">
                <Schedule caption={group.title} head={copy.scheduleHead} rows={group.rows} />
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section id="terms" title={copy.terms.title} lede={copy.terms.lede} tone="raised">
        <dl className="border-ink border-t-2">
          {copy.terms.rows.map((row) => (
            <div
              key={row.label}
              className="border-line grid gap-x-6 gap-y-1 border-b py-4 sm:grid-cols-[11rem_1fr]"
            >
              <dt className="label text-ink-muted pt-1">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <CtaBand />
    </>
  );
}
