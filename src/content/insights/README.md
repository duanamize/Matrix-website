# Insights

The Insights section is built but unpublished: it is not linked from navigation, is excluded from
the sitemap, and is marked `noindex`. With no articles, `/insights` returns 404.

To publish an article:

1. Add an entry to `articles` in `src/content/insights/index.ts` (validated by `insightSchema`).
2. Add the body as `src/content/insights/<slug>.mdx` and register it in `articleBodies` in the same file.
3. When ready to go public, set `insightsPublished` to `true` in `src/content/insights/index.ts`.
   This adds the section to the sitemap, removes `noindex` and adds the footer link.
