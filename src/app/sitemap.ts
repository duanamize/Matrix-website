import type { MetadataRoute } from "next";
import {
  areInsightsPublished,
  getCaseStudies,
  getDisciplines,
  getInsights,
  getServices,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, disciplines, caseStudies, insights] = await Promise.all([
    getServices(),
    getDisciplines(),
    getCaseStudies(),
    areInsightsPublished() ? getInsights() : [],
  ]);
  const paths = [
    "/",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    ...disciplines.map((discipline) => `/services/disciplines/${discipline.slug}`),
    "/process",
    "/projects",
    ...caseStudies.map((project) => `/projects/${project.slug}`),
    "/about",
    "/contact",
    "/privacy",
    ...(insights.length ? ["/insights", ...insights.map((a) => `/insights/${a.slug}`)] : []),
  ];
  return paths.map((path) => ({
    url: absoluteUrl(path),
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
