# Decisions

Decisions made during the build, in the order they came up. Each can be revisited.

## Design concept: the drawing set

The site is laid out as a set of engineering drawings.

- Every inner page opens with a **title block** (sheet number plus two or three facts).
- Sections carry **sheet references** (`S-100`, `A-201`) in monospace.
- Data is shown as **schedules**: ruled tables and numbered lists, not cards.
- Corners are square, rules are hairlines, and the only shadows are none.
- Illustrations are **technical drawings drawn for this site**: a plain-language data center
  elevation in the hero and a schematic site section in the lifecycle cutaway. No stock photos, no icon set.
- Colour: paper off-whites and navy ink for about 90% of any screen. Orange appears only on the
  main call to action and on sign-off gates. One navy section per page at most (the cutaway),
  plus the footer.
- Type: Archivo (variable width axis, set slightly extended for headings) and IBM Plex Mono for
  annotations and figures. Two families, both self-hosted by `next/font` at build time.
- Motion (added December 2026 at the owner's request, replacing "nothing animates on scroll"):
  CSS only, no library. Hero and page headers rise in on load; sections rise and wipe in on
  scroll through `animation-timeline: view()` (browsers without it show the page static). Text
  is never faded, because a faded heading measured LCP 3.6 s and failed contrast checks
  mid-fade. Reduced motion turns all of it off. A page cross-fade with React `<ViewTransition>`
  was tried and removed: it also ran on first load and froze input for about 0.6 s.
- Hero figure (A-001) replaced the concept single line diagram (E-101), which read as noise to
  non-technical visitors. It shows one building, server halls, cooling, two power feeds and the
  four stages, with five plain labels.

## Technology

| Decision                                                   | Reason                                                                                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js 16.5 App Router with Cache Components              | Latest stable. Every page is prerendered; only the form action runs on the server.                                                           |
| TypeScript 6.0, not 7.x                                    | `typescript-eslint` (via `eslint-config-next`) supports `<6.1`. Move to 7 when it does.                                                      |
| Tailwind CSS 4 with `--color-*: initial`                   | Removes the default palette, so only the semantic tokens in `src/styles/tokens.css` exist as utilities.                                      |
| No motion library                                          | CSS transitions cover the single animation.                                                                                                  |
| Radix primitives for Tabs and Dialog only                  | Keyboard and focus handling for the cutaway tabs and the mobile menu. FAQ and deliverables use native `<details>`.                           |
| Content in typed TS files plus MDX                         | Structured data is validated with Zod at build; long-form text (case studies, privacy) is MDX. All access goes through `src/lib/content.ts`. |
| Contact form as a Server Action                            | Works without JavaScript, validated on the server.                                                                                           |
| Resend called with `fetch`                                 | One HTTP call does not justify an SDK. The provider sits behind the `EmailProvider` interface.                                               |
| In-memory rate limit                                       | No database allowed. The limit is per server instance; see the `shortcut:` note in `src/features/contact/guard.ts`.                          |
| Static CSP with `'unsafe-inline'` for scripts              | A nonce-based CSP forces every page to render per request. Static pages were preferred; all other directives are locked to `'self'`.         |
| Plain `<img>` for the logo, client logos and founder photo | They are SVGs or a 200 px JPEG; the image optimiser adds nothing.                                                                            |
| Open Graph images generated on request                     | `next/og` routes; they use the white-background logo because OG renderers do not handle transparency reliably.                               |

## Dependencies (one line each)

Runtime

- `next`, `react`, `react-dom`: the framework.
- `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`: compile MDX content.
- `zod`: validates content files and the enquiry form.
- `radix-ui`: accessible Tabs and Dialog.

Development

- `typescript`, `@types/*`: type checking.
- `tailwindcss`, `@tailwindcss/turbopack`: styling.
- `eslint`, `eslint-config-next`, `eslint-config-prettier`: linting.
- `prettier`, `prettier-plugin-tailwindcss`: formatting and class order.
- `@playwright/test`, `@axe-core/playwright`: smoke, interaction and accessibility tests.
- `sharp`: generates favicons and optimised logo files from `brand-source/`.

## Structure and scope

- **Services**: six service lines at `/services/<slug>` and eight technical disciplines at
  `/services/disciplines/<slug>`.
- **Cutaway links**: each stage links to one service page; each system links to its discipline.
- **Case studies**: written only for the three programmes the profile describes in detail
  (1 GW campus, Guwahati national data center, 50 MW colocation Phase 1). The other twelve are
  listed in the index only.
- **Projects**: all fifteen are the founder's work in previous roles and are labelled so on the
  index, on every case study and on the home page. The data model has an `attribution` field so
  Matrix's own engagements can be added later.
- **Insights**: content model, index and article templates exist. With no articles the routes
  return 404, are disallowed in `robots.txt`, are absent from the sitemap and are not linked.
- **Intro splash screen**: removed. There is no preloader.
- **Header**: not sticky, to keep the viewport for content. The call to action repeats in the
  hero and at the end of every page.
- **Logo**: the supplied SVG is used unmodified in the header and footer. On navy it sits on a
  white panel. Favicons and app icons use the emblem (the supplied PNG with the wordmark band
  cut off), generated by `npm run assets`.
- **Logo files** were found in the Downloads folder, not in the project folder, and copied to
  `brand-source/`.
- **Old static site** in `website/` is untouched (it had uncommitted changes). It is excluded
  from lint and type-checking and can be deleted once the new site is live.
- **Copyright line** has no year: Cache Components prerenders pages, and a build-time year would
  go stale.
- **Work is on the `next-rebuild` branch**, not `main`.
