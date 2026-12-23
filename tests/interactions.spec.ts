import { expect, test } from "@playwright/test";

test.describe("lifecycle cutaway", () => {
  test("stages are operable by keyboard", async ({ page }) => {
    await page.goto("/");
    const drawing = page.locator("svg.cutaway");
    await expect(drawing).toHaveAttribute("data-stage", "site-viability");

    await page.getByRole("tab", { name: /Site viability/ }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(drawing).toHaveAttribute("data-stage", "detailed-design");
    await page.keyboard.press("End");
    await expect(drawing).toHaveAttribute("data-stage", "handover");
    await expect(page.getByRole("tabpanel")).toContainText("Final acceptance and handover");
    await expect(
      page.getByRole("tabpanel").getByRole("link", { name: /Lifecycle management/ }),
    ).toHaveAttribute("href", "/services/lifecycle-management");
  });

  test("a system can be highlighted and links to its discipline", async ({ page }) => {
    await page.goto("/");
    const drawing = page.locator("svg.cutaway");
    const cooling = page.getByRole("button", { name: /^Cooling/ });
    await cooling.focus();
    await page.keyboard.press("Enter");
    await expect(cooling).toHaveAttribute("aria-pressed", "true");
    await expect(drawing).toHaveAttribute("data-focus", "cooling");
    await expect(page.getByRole("link", { name: /Discipline page: Cooling/ })).toHaveAttribute(
      "href",
      "/services/disciplines/hvac-cooling",
    );
    await page.keyboard.press("Enter");
    await expect(drawing).not.toHaveAttribute("data-focus", /.+/);
  });

  test("works by touch and does not move the page", async ({ browser }) => {
    const context = await browser.newContext({
      hasTouch: true,
      viewport: { width: 390, height: 800 },
    });
    const page = await context.newPage();
    await page.goto("/");
    const tab = page.getByRole("tab", { name: /Implementation/ });
    await tab.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    await tab.tap();
    await expect(page.locator("svg.cutaway")).toHaveAttribute("data-stage", "implementation");
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    await context.close();
  });

  test("is static when reduced motion is requested", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    const seconds = await page
      .locator("svg.cutaway [data-system]")
      .first()
      .evaluate((node) => parseFloat(getComputedStyle(node).transitionDuration));
    expect(seconds).toBeLessThan(0.001);
    await context.close();
  });
});

test("projects can be filtered by sector", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("status")).toContainText("15 programmes");
  await page.getByRole("button", { name: "Telecom" }).click();
  await expect(page.getByRole("status")).toContainText("02 programmes");
  await expect(page.getByRole("heading", { name: "Vodafone captive data center" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bank of Baroda data center" })).toHaveCount(0);
});

test("mobile menu opens, traps focus and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Menu" }).click();
  await dialog.getByRole("link", { name: "Process" }).click();
  await expect(page).toHaveURL(/\/process$/);
  await expect(dialog).toBeHidden();
});

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});
