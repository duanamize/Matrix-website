// Mobile Lighthouse run over the main templates. Start the production server first, then:
//   node scripts/lighthouse.mjs [baseUrl]
// Uses Playwright's Chromium, so no separate Chrome install is needed.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const paths = [
  "/",
  "/services",
  "/services/data-center-build-design-pmc",
  "/process",
  "/projects",
  "/about",
  "/contact",
];
mkdirSync(".lighthouse", { recursive: true });

let failed = false;
for (const path of paths) {
  const out = `.lighthouse/${path === "/" ? "home" : path.slice(1).replaceAll("/", "_")}.json`;
  execFileSync(
    "npx",
    [
      "--yes",
      "lighthouse",
      base + path,
      "--quiet",
      "--output=json",
      `--output-path=${out}`,
      "--chrome-flags=--headless=new --no-sandbox",
    ],
    {
      stdio: "ignore",
      shell: true,
      env: { ...process.env, CHROME_PATH: chromium.executablePath() },
    },
  );
  const { categories, audits } = JSON.parse(readFileSync(out, "utf8"));
  const score = (id) => Math.round(categories[id].score * 100);
  const scores = ["performance", "accessibility", "best-practices", "seo"].map(score);
  const lcp = audits["largest-contentful-paint"].numericValue / 1000;
  const cls = audits["cumulative-layout-shift"].numericValue;
  if (scores.some((s) => s < 95) || lcp >= 2 || cls >= 0.05) failed = true;
  console.log(
    `${path.padEnd(42)} perf ${scores[0]}  a11y ${scores[1]}  bp ${scores[2]}  seo ${scores[3]}  LCP ${lcp.toFixed(2)}s  CLS ${cls.toFixed(3)}`,
  );
}
process.exit(failed ? 1 : 0);
