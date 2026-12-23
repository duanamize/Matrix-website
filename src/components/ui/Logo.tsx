import { site } from "@/content/site";

/**
 * The brand logo, always the untouched SVG file. A plain <img> is used because the file is a
 * small static vector and must not pass through the raster image optimiser.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo.svg"
      alt={site.ui.logoAlt}
      width={1828}
      height={1832}
      className={className}
      decoding="async"
    />
  );
}
