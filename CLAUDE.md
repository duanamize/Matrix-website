# Matrix Techno Consulting website

Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4. See @AGENTS.md: this Next.js
version differs from older ones; read `node_modules/next/dist/docs/` before using an API.

## Commands

- `npm run check`: lint, typecheck, format check, contrast, build, Playwright. Run before finishing.
- `npm run dev` / `npm run build` / `npm run test` (tests need a build; server on port 3100).
- `npm run assets`: regenerate icons from `brand-source/`.

## Conventions

- No copy in components. Text lives in `src/content`; read it through `src/lib/content.ts`.
- Colours: semantic tokens only (`src/styles/tokens.css`). The default Tailwind palette is
  disabled. Add any new pairing to `scripts/check-contrast.mjs`.
- Orange is for the primary call to action and sign-off gates only.
- Design concept is an engineering drawing set: title blocks, sheet codes, ruled schedules,
  square corners. No cards, gradients, icon sets or stock imagery.
- Motion is CSS only (`src/styles/globals.css`: `.enter`, `.reveal`, `.reveal-kids`). Never fade
  text in: it delays LCP and fails contrast mid-fade. Keyframes describe the start state only.
- Never modify the logo. Never serve files from `brand-source/`.
- Server components by default; client components only in `src/features` and the nav.
- Cache Components is on: no `new Date()` or request APIs in pages; `generateStaticParams` must
  return at least one entry.
- Each route segment that sets `openGraph` metadata needs its own `opengraph-image.tsx`.

## Content rules

- Facts come from the two source PDFs (kept out of git) and are logged in `docs/content-notes.md`.
- All listed projects are the founder's work in previous roles; keep that attribution visible.
- Do not publish anything from the client proposal: client name, site, fee, payment split.
- Write "Matrix Techno Consulting" and "data center".
