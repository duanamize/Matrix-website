import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { NumberedList } from "@/components/ui/NumberedList";
import { servicesPage as copy } from "@/content/pages";
import { getDisciplines, getService, getServices, getStages } from "@/lib/content";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = PageProps<"/services/[slug]">;

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.shortTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug);
  if (!service) notFound();

  const [services, disciplines, stages] = await Promise.all([
    getServices(),
    getDisciplines(),
    getStages(service.stages),
  ]);
  const path = `/services/${service.slug}`;
  const { detail } = copy;

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: service.title, description: service.summary, path })} />
      <PageHeader
        sheet={`S-1${service.number}`}
        title={service.title}
        lede={service.summary}
        crumbs={[
          { name: copy.servicesLabel, path: "/services" },
          { name: service.shortTitle, path },
        ]}
        titleBlock={[
          {
            label: detail.serviceLabel,
            value: `${service.number} of ${String(services.length).padStart(2, "0")}`,
          },
          { label: detail.itemsLabel, value: String(service.scope.length).padStart(2, "0") },
        ]}
      />
      <div className="sheet grid-12 gap-y-14 py-14 lg:py-20">
        <div className="col-span-12 lg:col-span-7">
          <div className="prose-sheet text-lede">
            {service.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="text-heading mt-14 mb-5">{detail.scopeTitle}</h2>
          <NumberedList items={service.scope} />
        </div>
        <aside className="col-span-12 flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
          <RelatedLinks
            title={detail.stagesTitle}
            links={stages.map((stage) => ({
              href: `/process#stage-${stage.id}`,
              label: stage.shortTitle,
              code: stage.number,
            }))}
          />
          <RelatedLinks
            title={detail.disciplinesTitle}
            links={disciplines
              .filter((discipline) => service.disciplines.includes(discipline.slug))
              .map((discipline) => ({
                href: `/services/disciplines/${discipline.slug}`,
                label: discipline.shortTitle,
                code: discipline.code,
              }))}
          />
          <RelatedLinks
            title={detail.otherServices}
            links={services
              .filter((other) => other.slug !== service.slug)
              .map((other) => ({
                href: `/services/${other.slug}`,
                label: other.shortTitle,
                code: other.number,
              }))}
          />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
