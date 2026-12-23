import { home } from "@/content/pages";
import { site } from "@/content/site";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ sheet: home.hero.drawing.sheet, title: site.tagline, detail: site.name });
}
