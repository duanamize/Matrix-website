import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().min(1);

export const systemIds = ["power", "cooling", "civil", "fire", "elv"] as const;
export const systemIdSchema = z.enum(systemIds);
export type SystemId = z.infer<typeof systemIdSchema>;

export const stageIds = [
  "site-viability",
  "detailed-design",
  "implementation",
  "handover",
] as const;
export const stageIdSchema = z.enum(stageIds);
export type StageId = z.infer<typeof stageIdSchema>;

const deliverableGroup = z.object({
  title: text,
  summary: text,
  rows: z.array(z.object({ item: text, deliverable: text })).min(1),
});

export const serviceSchema = z.object({
  slug,
  number: text,
  title: text,
  shortTitle: text,
  summary: text,
  body: z.array(text).min(1),
  scope: z.array(text).min(3),
  disciplines: z.array(slug),
  stages: z.array(stageIdSchema),
  seoDescription: text.max(170),
});
export type Service = z.infer<typeof serviceSchema>;

export const disciplineSchema = z.object({
  slug,
  code: text,
  title: text,
  shortTitle: text,
  system: systemIdSchema.optional(),
  summary: text,
  body: z.array(text).min(1),
  scope: z.array(text).min(3),
  experience: z.array(text),
  services: z.array(slug),
  seoDescription: text.max(170),
});
export type Discipline = z.infer<typeof disciplineSchema>;

export const stageSchema = z.object({
  id: stageIdSchema,
  number: text,
  title: text,
  shortTitle: text,
  summary: text,
  activities: z.array(text).min(3),
  gate: text,
  link: z.object({ label: text, href: text }),
  systems: z.record(systemIdSchema, text),
});
export type Stage = z.infer<typeof stageSchema>;

export const systemSchema = z.object({
  id: systemIdSchema,
  code: text,
  label: text,
  discipline: slug,
});
export type System = z.infer<typeof systemSchema>;

export const lifecycleSchema = z.object({
  stages: z.array(stageSchema).length(4),
  systems: z.array(systemSchema).length(5),
  stageOneExample: z.object({
    title: text,
    intro: text,
    groups: z.array(deliverableGroup).min(1),
  }),
});

export const projectSectors = [
  "Hyperscale",
  "Colocation",
  "Government",
  "BFSI",
  "Telecom",
  "Enterprise",
  "Advisory",
] as const;

export const projectSchema = z.object({
  slug,
  title: text,
  location: text.optional(),
  sectors: z.array(z.enum(projectSectors)).min(1),
  // "matrix": an engagement of Matrix Techno Consulting itself.
  // "founder-previous-role": work led by the founder while employed elsewhere.
  attribution: z.enum(["matrix", "founder-previous-role"]),
  employer: text,
  role: text,
  summary: text,
  capacityMw: text.optional(),
  racks: text.optional(),
  tier: text.optional(),
  facts: z.array(z.object({ label: text, value: text })),
  featured: z.boolean(),
  caseStudy: z.boolean(),
  seoDescription: text.max(170).optional(),
});
export type Project = z.infer<typeof projectSchema>;

export const clientSchema = z.object({
  name: text,
  // Only approved clients are rendered. Set to false to hide one without deleting it.
  approved: z.boolean(),
  // File in /public/clients. When absent the name is typeset instead.
  logo: z
    .object({ src: text, width: z.number().positive(), height: z.number().positive() })
    .optional(),
  context: text,
});
export type Client = z.infer<typeof clientSchema>;

export const founderSchema = z.object({
  name: text,
  role: text,
  descriptors: z.array(text),
  photo: z.object({ src: text, alt: text, width: z.number(), height: z.number() }),
  linkedin: z.url(),
  summary: text,
  bio: z.array(text).min(1),
  career: z.array(
    z.object({
      period: text,
      organisation: text,
      role: text,
      summary: text,
      current: z.boolean().default(false),
    }),
  ),
  competencies: z.array(z.object({ title: text, items: z.array(text).min(1) })),
  credentials: z.array(z.object({ code: text, name: text, detail: text })),
});
export type Founder = z.infer<typeof founderSchema>;

export const insightSchema = z.object({
  slug,
  title: text,
  description: text.max(170),
  publishedAt: z.iso.date(),
  author: text,
  topics: z.array(text),
});
export type Insight = z.infer<typeof insightSchema>;
