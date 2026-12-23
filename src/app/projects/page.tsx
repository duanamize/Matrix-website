import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { projectsPage as copy } from "@/content/pages";
import { projectSectors } from "@/content/schemas";
import { ProjectFilter } from "@/features/projects/ProjectFilter";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/projects" });

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.crumb, path: "/projects" }]}
        titleBlock={copy.titleBlock}
      />
      <div className="sheet py-14 lg:py-20">
        <aside
          aria-labelledby="attribution-title"
          className="border-accent bg-surface-raised mb-12 max-w-3xl border-l-4 p-5 sm:p-6"
        >
          <h2 id="attribution-title" className="label text-ink-muted">
            {copy.attribution.title}
          </h2>
          <p className="mt-2">{copy.attribution.text}</p>
        </aside>
        <h2 className="sr-only">{copy.title}</h2>
        <ProjectFilter
          projects={projects}
          sectors={projectSectors}
          copy={{ ...copy.filter, caseStudy: copy.caseStudyLabel, columns: copy.columns }}
        />
      </div>
      <CtaBand />
    </>
  );
}
