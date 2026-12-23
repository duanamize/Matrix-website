import { projectsPage } from "@/content/pages";
import { site } from "@/content/site";
import { getCaseStudies, getProject } from "@/lib/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = site.name;
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug);
  return renderOg({
    sheet: projectsPage.sheet,
    title: project?.title ?? site.tagline,
    detail: project ? `${projectsPage.caseStudyLabel} · ${project.employer}` : site.name,
  });
}
