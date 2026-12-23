import { servicesPage as copy } from "@/content/pages";
import { site } from "@/content/site";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = copy.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ sheet: copy.sheet, title: copy.title, detail: site.name });
}
