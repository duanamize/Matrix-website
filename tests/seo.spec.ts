import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test("old .html URLs redirect permanently", async ({ request }) => {
  for (const [from, to] of [
    ["/index.html", "/"],
    ["/about.html", "/about"],
    ["/services.html", "/services"],
    ["/process.html", "/process"],
    ["/projects.html", "/projects"],
    ["/contact.html", "/contact"],
    ["/privacy.html", "/privacy"],
  ] as const) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(response.headers().location, from).toBe(to);
  }
});

test("sitemap, robots and manifest are served", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/services/disciplines/site-viability-tvra");
  expect(sitemap).toContain("/projects/national-data-center-guwahati");
  expect(sitemap).not.toContain("/insights");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  expect(robots).toContain("Disallow: /insights");
  expect((await request.get("/manifest.webmanifest")).ok()).toBe(true);
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
});

test("insights stays unpublished", async ({ request }) => {
  expect((await request.get("/insights")).status()).toBe(404);
});

test("security headers are set", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("structured data is present", async ({ page }) => {
  const types = async (path: string) => {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.map((block) => JSON.parse(block)["@type"]);
  };
  expect(await types("/")).toContain("ProfessionalService");
  const service = await types("/services/lifecycle-management");
  expect(service).toEqual(
    expect.arrayContaining(["Service", "BreadcrumbList", "ProfessionalService"]),
  );
});

test("no internal link is broken", async ({ page, request }) => {
  const seen = new Set<string>();
  const queue = [...pages];
  while (queue.length) {
    const path = queue.shift()!;
    if (seen.has(path)) continue;
    seen.add(path);
    const response = await request.get(path);
    expect(response.status(), path).toBeLessThan(400);
    if (!(response.headers()["content-type"] ?? "").includes("text/html")) continue;
    await page.goto(path);
    const hrefs = await page
      .locator("a[href^='/']")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!.split("#")[0]!));
    for (const href of hrefs) if (href && !seen.has(href)) queue.push(href);
    // In-page anchors must point at a real element.
    const anchors = await page.locator("a[href*='#']").evaluateAll((links) =>
      links
        .map((link) => new URL((link as HTMLAnchorElement).href))
        .filter((url) => url.pathname === location.pathname && url.hash.length > 1)
        .filter((url) => !document.getElementById(url.hash.slice(1)))
        .map((url) => url.hash),
    );
    expect(anchors, `${path} anchors`).toEqual([]);
  }
  expect(seen.size).toBeGreaterThan(20);
});
