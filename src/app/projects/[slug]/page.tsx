import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { TextLink } from "@/components/ui/TextLink";
import { projectsPage as copy } from "@/content/pages";
import { getCaseStudies, getCaseStudyBody, getProject } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/projects/[slug]">;

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project?.caseStudy) return {};
  return pageMetadata({
    title: `${project.title}: case study`,
    description: project.seoDescription ?? project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project?.caseStudy) notFound();

  const [Body, caseStudies] = await Promise.all([getCaseStudyBody(project.slug), getCaseStudies()]);
  const { detail, columns } = copy;
  const specs = [
    { label: columns.capacity, value: project.capacityMw },
    { label: columns.racks, value: project.racks },
    { label: columns.tier, value: project.tier },
    ...project.facts,
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={project.title}
        lede={project.summary}
        crumbs={[
          { name: copy.crumb, path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
        titleBlock={specs}
      />
      <div className="sheet grid-12 gap-y-14 py-14 lg:py-20">
        <article className="prose-sheet col-span-12 lg:col-span-7">
          <Body />
        </article>
        <aside className="col-span-12 flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
          <div className="border-accent bg-surface-raised border-l-4 p-5">
            <h2 className="label text-ink-muted">{detail.attributionLabel}</h2>
            <p className="mt-2">{detail.attributionText}</p>
            <dl className="border-line mt-4 border-t text-sm">
              {[
                [detail.employerLabel, project.employer],
                [detail.roleLabel, project.role],
                [detail.locationLabel, project.location],
              ].map(([label, value]) =>
                value ? (
                  <div key={label} className="border-line border-b py-2.5">
                    <dt className="label text-ink-muted">{label}</dt>
                    <dd className="mt-0.5">{value}</dd>
                  </div>
                ) : null,
              )}
            </dl>
          </div>
          <RelatedLinks
            title={copy.caseStudyLabel}
            links={caseStudies
              .filter((other) => other.slug !== project.slug)
              .map((other) => ({ href: `/projects/${other.slug}`, label: other.title }))}
          />
          <TextLink href="/projects">{detail.back}</TextLink>
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
