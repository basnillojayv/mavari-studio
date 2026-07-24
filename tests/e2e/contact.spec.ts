import { expect, test } from "@playwright/test";

/**
 * Contact enquiry journey (blueprint 28 / 24): client validation blocks a bad
 * submission and preserves input; a valid submission reaches the success state.
 */
test("invalid enquiry shows accessible validation and preserves input", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("A");
  await page.getByRole("button", { name: "Send enquiry" }).click();

  await expect(page.getByRole("alert").first()).toBeVisible();
  // Input is preserved on failure.
  await expect(page.getByLabel("Name")).toHaveValue("A");
});

test("valid enquiry reaches the thank-you state", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("What can we help with?").selectOption("website");
  await page
    .getByLabel("Project brief")
    .fill("We are building a considered marketing site and want a long-term partner.");
  await page.getByLabel(/privacy notice/i).check();
  await page.getByRole("button", { name: "Send enquiry" }).click();

  await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
});
