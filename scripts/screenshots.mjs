// Full-page screenshots of every page at the four review widths.
// Usage: start the site (npm run start), then `npm run screenshots [baseUrl]`.
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const only = process.argv[3];
const widths = [390, 768, 1440, 1920];
const pages = {
  home: "/",
  services: "/services",
  service: "/services/data-center-build-design-pmc",
  discipline: "/services/disciplines/electrical-power",
  process: "/process",
  projects: "/projects",
  "case-study": "/projects/50-mw-colocation-facility-phase-1",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  "not-found": "/no-such-page",
};

await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  for (const [name, path] of Object.entries(pages)) {
    if (only && name !== only) continue;
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.screenshot({ path: `screenshots/${name}-${width}.png`, fullPage: true });
  }
  await context.close();
}
await browser.close();
console.log("Screenshots written to ./screenshots");
