import type { ComponentType } from "react";
import type { Insight } from "../schemas";

// Flip to true once there are articles to publish. See README.md in this folder.
export const insightsPublished = false;

export const articles: Insight[] = [];

// One loader per article slug, e.g. "my-article": () => import("./my-article.mdx").
export const articleBodies: Record<string, () => Promise<{ default: ComponentType }>> = {};
