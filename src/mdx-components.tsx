import type { MDXComponents } from "mdx/types";

// Prose styling comes from the `.prose-sheet` wrapper in src/styles/globals.css.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
