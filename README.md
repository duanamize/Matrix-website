# Matrix Techno Consulting website

Marketing site for Matrix Techno Consulting, a Mumbai data center consultancy.
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Every page is prerendered; the
only server code is the contact form action.

## Setup

Requires Node.js 22 or newer.

```bash
npm install
npx playwright install chromium   # once, for tests
cp .env.example .env.local        # then fill in the values
npm run dev                       # http://localhost:3000
```

## Commands

| Command                                 | What it does                                                                     |
| --------------------------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`                           | Development server                                                               |
| `npm run build` / `npm run start`       | Production build / serve it                                                      |
| `npm run check`                         | Everything CI runs: lint, type-check, format check, contrast check, build, tests |
| `npm run lint` / `typecheck` / `format` | Individual checks; `format` rewrites files                                       |
| `npm run contrast`                      | WCAG AA contrast check of every colour pairing in the tokens                     |
| `npm run test`                          | Playwright smoke, interaction, SEO and axe accessibility tests (needs a build)   |
| `npm run assets`                        | Regenerate favicons, app icons and logo files from `brand-source/`               |
| `npm run screenshots -- <url>`          | Full-page screenshots of every page at 390, 768, 1440, 1920 px                   |
| `npm run lighthouse -- <url>`           | Mobile Lighthouse over the main pages; fails under 95                            |

`screenshots` and `lighthouse` need the site running, for example `npm run start` in another
terminal and `http://localhost:3000` as the URL.

## Environment variables

| Variable               | Required           | Purpose                                                                                                                                                                            |
| ---------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Site origin without trailing slash, e.g. `https://www.example.com`. Drives canonical URLs, sitemap, robots, Open Graph and structured data. Falls back to Vercel's production URL. |
| `RESEND_API_KEY`       | For the form       | API key from [resend.com](https://resend.com).                                                                                                                                     |
| `CONTACT_TO_EMAIL`     | For the form       | Inbox that receives enquiries.                                                                                                                                                     |
| `CONTACT_FROM_EMAIL`   | For the form       | Sender on a domain verified in Resend, e.g. `Matrix Techno Consulting <enquiries@your-domain>`.                                                                                    |

If any of the three email values is missing, the form does **not** pretend to work: it tells the
visitor the message was not sent and shows the phone number and email address.

## Editing content

All copy lives in `src/content`. Components contain no text of their own. Content is validated
when the site builds, so a missing or malformed field fails the build with a message naming it.

| To change                                                     | Edit                                                                         |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Phone, email, address, navigation, footer                     | `src/content/site.ts`                                                        |
| Headings and copy on each page, FAQ, form labels and messages | `src/content/pages.ts`                                                       |
| Service lines                                                 | `src/content/services.ts`                                                    |
| Technical disciplines                                         | `src/content/disciplines.ts`                                                 |
| Lifecycle stages, cutaway text, Stage 1 deliverables          | `src/content/lifecycle.ts`                                                   |
| Projects                                                      | `src/content/projects.ts`                                                    |
| Case study text                                               | `src/content/case-studies/<slug>.mdx` (set `caseStudy: true` on the project) |
| Client logos                                                  | `src/content/clients.ts`: set `approved: false` to hide one                  |
| Founder profile                                               | `src/content/founder.ts`                                                     |
| Privacy policy                                                | `src/content/legal/privacy.mdx`                                              |
| Insights articles                                             | `src/content/insights/` (see the README there)                               |

Adding a service, discipline or case study creates its page, sitemap entry and Open Graph image
automatically. A new top-level page needs its own `opengraph-image.tsx` next to `page.tsx`.

To move to a headless CMS later, replace the function bodies in `src/lib/content.ts`. Pages and
components only call those functions.

### Logo

Source files are in `brand-source/`. Do not edit them. After replacing one, run `npm run assets`.
The 4096 px PNGs are never served.

## Structure

```
src/app          routes, metadata, sitemap, robots, Open Graph images
src/components   ui (primitives), layout (header, footer, page header), sections
src/features     lifecycle-cutaway, contact (form, server action, email, spam guard), projects
src/content      all copy and data, with Zod schemas
src/lib          data access, SEO helpers, environment
src/styles       design tokens and global CSS
tests            Playwright specs
docs             decisions.md, content-notes.md
scripts          asset generation, contrast check, screenshots, Lighthouse
website          the previous static site, kept for reference; safe to delete after launch
```

## Deployment (Vercel)

1. Import the repository in Vercel. The framework preset "Next.js" needs no changes; the project
   root is the repository root (not `website/`).
2. Add the four environment variables above for Production (and Preview if you want the form to
   work there).
3. In Resend, verify the sending domain and use an address on it for `CONTACT_FROM_EMAIL`.
4. Deploy, then add the custom domain and set `NEXT_PUBLIC_SITE_URL` to it. Redeploy so
   canonical URLs pick it up.

Security headers (CSP, HSTS, frame and referrer policies) and the redirects from the old `.html`
URLs are defined in `next.config.ts`, so they apply on any host that runs Next.js.

## Before going live

- Confirm the client names in `src/content/clients.ts` may be shown, with their logos.
- Confirm the items under "Conflicts" in `docs/content-notes.md`.
- Confirm that the Powai address, the GSTIN and the Outlook email address should be public.
- Send a test enquiry from the deployed site.
