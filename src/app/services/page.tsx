import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { DisciplineIndex } from "@/components/sections/DisciplineIndex";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { TextLink } from "@/components/ui/TextLink";
import { servicesPage as copy } from "@/content/pages";
import { getDisciplines, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/services" });

export default async function ServicesPage() {
  const [services, disciplines] = await Promise.all([getServices(), getDisciplines()]);
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.servicesLabel, path: "/services" }]}
        titleBlock={copy.titleBlock}
      />
      <section aria-labelledby="lines-title" className="border-line border-b">
        <div className="sheet grid-12 py-14 lg:py-20">
          <h2 id="lines-title" className="label text-ink-muted col-span-12 mb-6 lg:col-span-3">
            {copy.servicesLabel}
          </h2>
          <div className="col-span-12 lg:col-span-9">
            <ServiceIndex services={services} />
            <p className="mt-8">
              <TextLink href="/process#stage-1-deliverables">{copy.stageOneLink}</TextLink>
            </p>
          </div>
        </div>
      </section>
      <Section
        id="disciplines"
        title={copy.disciplines.title}
        lede={copy.disciplines.lede}
        tone="raised"
      >
        <DisciplineIndex disciplines={disciplines} detailed />
      </Section>
      <CtaBand />
    </>
  );
}
