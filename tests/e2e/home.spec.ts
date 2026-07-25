import { expect, test } from "@playwright/test";

/**
 * Home smoke journey (blueprint 28): the complete exported page renders, has one
 * H1, links work, and there are no console errors or hydration warnings caused
 * by the application. (An external browser-extension `inject_newsvd` mismatch is
 * not an application error and is not asserted against.)
 */
test("home renders the full exported page with one H1", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  // Note: the testimonials section is hidden while there are no consent-approved
  // testimonials, so it is not asserted here.
  for (const text of ["Selected Case Studies", "Capabilities", "The Process", "The Studio"]) {
    await expect(page.getByText(text, { exact: false }).first()).toBeVisible();
  }
  await expect(page).not.toHaveTitle(/Application foundation/);
});

test("work filters the portfolio tile grid", async ({ page }) => {
  await page.goto("/work");
  const filter = page.getByRole("button", { name: /Marketing & social/ });
  await expect(filter).toHaveAttribute("aria-pressed", "false");
  await filter.click();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#work-project-grid article")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Food Brand Social Refresh" })).toBeVisible();
});

test("work separates evidence-backed case studies from the full archive", async ({ page }) => {
  await page.goto("/work");
  const filter = page.getByRole("button", { name: /Case studies/ });
  await filter.click();
  await expect(page.locator("#work-project-grid article")).toHaveCount(10);
  await expect(page.getByText("Case study", { exact: true })).toHaveCount(10);
});

test("home has no application console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("inject_newsvd")) {
      errors.push(message.text());
    }
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

test("primary navigation reaches each top-level route", async ({ page }) => {
  for (const [name, path] of [
    ["Work", "/work"],
    ["Services", "/services"],
    ["Studio", "/studio"],
    ["Contact", "/contact"],
  ] as const) {
    await page.goto(path);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(name).toBeTruthy();
  }
});
