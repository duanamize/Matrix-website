/**
 * Data-access layer. Pages and components read content only through these functions.
 * Today they return validated local files; a headless CMS can replace the bodies of
 * these functions without any change to the UI.
 */
import type { ComponentType } from "react";
import { z } from "zod";
import { clients } from "@/content/clients";
import { disciplines } from "@/content/disciplines";
import { founder } from "@/content/founder";
import { articleBodies, articles, insightsPublished } from "@/content/insights";
import { lifecycle } from "@/content/lifecycle";
import { projects } from "@/content/projects";
import {
  clientSchema,
  disciplineSchema,
  founderSchema,
  insightSchema,
  lifecycleSchema,
  projectSchema,
  serviceSchema,
  type StageId,
} from "@/content/schemas";
import { services } from "@/content/services";

// Validation runs once at module load, so bad content fails the build.
const data = {
  services: z.array(serviceSchema).parse(services),
  disciplines: z.array(disciplineSchema).parse(disciplines),
  lifecycle: lifecycleSchema.parse(lifecycle),
  projects: z.array(projectSchema).parse(projects),
  clients: z.array(clientSchema).parse(clients),
  founder: founderSchema.parse(founder),
  insights: z.array(insightSchema).parse(articles),
};

for (const article of data.insights) {
  if (!articleBodies[article.slug])
    throw new Error(`Insight "${article.slug}" has no MDX body registered`);
}

type Mdx = ComponentType;

export async function getServices() {
  return data.services;
}
export async function getService(slug: string) {
  return data.services.find((service) => service.slug === slug) ?? null;
}

export async function getDisciplines() {
  return data.disciplines;
}
export async function getDiscipline(slug: string) {
  return data.disciplines.find((discipline) => discipline.slug === slug) ?? null;
}

export async function getLifecycle() {
  return data.lifecycle;
}
export async function getStages(ids?: readonly StageId[]) {
  return ids
    ? data.lifecycle.stages.filter((stage) => ids.includes(stage.id))
    : data.lifecycle.stages;
}

export async function getProjects() {
  return data.projects;
}
export async function getFeaturedProjects() {
  return data.projects.filter((project) => project.featured);
}
export async function getProject(slug: string) {
  return data.projects.find((project) => project.slug === slug) ?? null;
}
export async function getCaseStudies() {
  return data.projects.filter((project) => project.caseStudy);
}
export async function getCaseStudyBody(slug: string): Promise<Mdx> {
  return (await import(`@/content/case-studies/${slug}.mdx`)).default;
}

/** Clients cleared for display. */
export async function getApprovedClients() {
  return data.clients.filter((client) => client.approved);
}

export async function getFounder() {
  return data.founder;
}

export async function getPrivacyBody(): Promise<Mdx> {
  return (await import("@/content/legal/privacy.mdx")).default;
}

export function areInsightsPublished() {
  return insightsPublished && data.insights.length > 0;
}
export async function getInsights() {
  return [...data.insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
export async function getInsight(slug: string) {
  return data.insights.find((article) => article.slug === slug) ?? null;
}
export async function getInsightBody(slug: string): Promise<Mdx | null> {
  const load = articleBodies[slug];
  return load ? (await load()).default : null;
}
