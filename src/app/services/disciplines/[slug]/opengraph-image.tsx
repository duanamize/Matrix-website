import { site } from "@/content/site";
import { getDiscipline, getDisciplines } from "@/lib/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = site.name;
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await getDisciplines()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const discipline = await getDiscipline((await params).slug);
  return renderOg({
    sheet: `${discipline?.code ?? "S"}-100`,
    title: discipline?.title ?? site.tagline,
    detail: site.name,
  });
}
