import { expect, test } from "@playwright/test";
import { filledTooFast, honeypotFilled, isRateLimited } from "../src/features/contact/guard";

test("empty submission reports each required field", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Please correct the highlighted fields.",
  );
  await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText(/Tell us a little about the project/)).toBeVisible();
});

test("never claims success when email is not configured", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel(/Full name/).fill("Test Visitor");
  await page.getByLabel(/Work email/).fill("visitor@example.com");
  await page
    .getByLabel(/Project details/)
    .fill("A 5 MW Tier III site assessment near Pune, starting next quarter.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(3200); // the form rejects submissions faster than a person can type
  await page.getByRole("button", { name: "Send enquiry" }).click();

  const alert = page.locator("form").getByRole("alert");
  await expect(alert).toContainText("The form could not send your enquiry");
  await expect(alert.getByRole("link", { name: "+91 80808 89900" })).toBeVisible();
  await expect(alert.getByRole("link", { name: /@/ })).toHaveAttribute("href", /^mailto:/);
  await expect(page.getByText("Enquiry sent")).toHaveCount(0);
  // What the visitor typed is kept.
  await expect(page.getByLabel(/Full name/)).toHaveValue("Test Visitor");
});

test("filled honeypot is rejected", async ({ page }) => {
  await page.goto("/contact");
  await page
    .locator('input[name="website"]')
    .evaluate((node: HTMLInputElement) => (node.value = "spam"));
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "We could not accept this submission",
  );
});

test("guard: rate limit allows five per window", () => {
  const key = `test-${Math.random()}`;
  const now = 1_000_000;
  for (let i = 0; i < 5; i++) expect(isRateLimited(key, now + i)).toBe(false);
  expect(isRateLimited(key, now + 6)).toBe(true);
  expect(isRateLimited(key, now + 11 * 60 * 1000)).toBe(false);
});

test("guard: automated submissions are detected", () => {
  const form = (entries: Record<string, string>) => {
    const data = new FormData();
    for (const [name, value] of Object.entries(entries)) data.set(name, value);
    return data;
  };
  expect(honeypotFilled(form({ website: "x" }))).toBe(true);
  expect(honeypotFilled(form({ website: "" }))).toBe(false);
  expect(filledTooFast(form({ elapsed: "400" }))).toBe(true);
  expect(filledTooFast(form({ elapsed: "9000" }))).toBe(false);
  expect(filledTooFast(form({}))).toBe(false);
});
