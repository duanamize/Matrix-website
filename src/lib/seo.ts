import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteUrl } from "./env";

type PageMeta = { title: string; description: string; path: string; index?: boolean };

/** Per-page metadata with canonical URL and Open Graph fields. */
export function pageMetadata({ title, description, path, index = true }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function absoluteUrl(path: string) {
  return `${siteUrl()}${path === "/" ? "" : path}`;
}

type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

const organizationId = () => `${siteUrl()}/#organization`;

export function organizationJsonLd() {
  const { contact } = site;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId(),
    name: site.name,
    description: site.description,
    url: siteUrl(),
    logo: absoluteUrl("/brand/icon-512.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.addressLines.slice(0, 2).join(", "),
      addressLocality: contact.locality,
      addressRegion: contact.region,
      postalCode: contact.postalCode,
      addressCountry: contact.country,
    },
    areaServed: "IN",
  };
}

export function serviceJsonLd(service: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: absoluteUrl(service.path),
    serviceType: "Data center consulting",
    provider: { "@id": organizationId() },
    areaServed: "IN",
  };
}
