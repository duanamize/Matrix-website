import { site } from "@/content/site";
import { getService, getServices } from "@/lib/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = site.name;
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = await getService((await params).slug);
  return renderOg({
    sheet: `S-1${service?.number ?? "00"}`,
    title: service?.shortTitle ?? site.tagline,
    detail: site.name,
  });
}
