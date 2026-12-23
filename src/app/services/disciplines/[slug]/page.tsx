import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { NumberedList } from "@/components/ui/NumberedList";
import { servicesPage as copy } from "@/content/pages";
import { getDiscipline, getDisciplines, getServices } from "@/lib/content";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = PageProps<"/services/disciplines/[slug]">;

export async function generateStaticParams() {
  return (await getDisciplines()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const discipline = await getDiscipline((await params).slug);
  if (!discipline) return {};
  return pageMetadata({
    title: `${discipline.title} for data centers`,
    description: discipline.seoDescription,
    path: `/services/disciplines/${discipline.slug}`,
  });
}

export default async function DisciplinePage({ params }: Props) {
  const discipline = await getDiscipline((await params).slug);
  if (!discipline) notFound();

  const [disciplines, services] = await Promise.all([getDisciplines(), getServices()]);
  const path = `/services/disciplines/${discipline.slug}`;
  const { detail } = copy;

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: `${discipline.title} for data centers`,
          description: discipline.summary,
          path,
        })}
      />
      <PageHeader
        sheet={`${discipline.code}-100`}
        title={discipline.title}
        lede={discipline.summary}
        crumbs={[
          { name: copy.servicesLabel, path: "/services" },
          { name: discipline.shortTitle, path },
        ]}
        titleBlock={[
          { label: detail.disciplineLabel, value: discipline.code },
          { label: detail.itemsLabel, value: String(discipline.scope.length).padStart(2, "0") },
        ]}
      />
      <div className="sheet grid-12 gap-y-14 py-14 lg:py-20">
        <div className="col-span-12 lg:col-span-7">
          <div className="prose-sheet text-lede">
            {discipline.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="text-heading mt-14 mb-5">{detail.scopeTitle}</h2>
          <NumberedList items={discipline.scope} />
          {discipline.experience.length > 0 ? (
            <>
              <h2 className="text-heading mt-14">{detail.experienceTitle}</h2>
              <p className="text-ink-muted mt-1 mb-5">{detail.experienceNote}</p>
              <NumberedList items={discipline.experience} />
            </>
          ) : null}
        </div>
        <aside className="col-span-12 flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
          <RelatedLinks
            title={detail.servicesTitle}
            links={services
              .filter((service) => discipline.services.includes(service.slug))
              .map((service) => ({
                href: `/services/${service.slug}`,
                label: service.shortTitle,
                code: service.number,
              }))}
          />
          <RelatedLinks
            title={detail.otherDisciplines}
            links={disciplines
              .filter((other) => other.slug !== discipline.slug)
              .map((other) => ({
                href: `/services/disciplines/${other.slug}`,
                label: other.shortTitle,
                code: other.code,
              }))}
          />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
