import { expect, test } from "@playwright/test";

test.describe("approved visual baselines", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("homepage above the fold", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveScreenshot("home-above-fold.png", {
      animations: "disabled",
      caret: "hide",
    });
  });

  test("work index and filter hierarchy", async ({ page }) => {
    await page.goto("/work");
    await expect(page).toHaveScreenshot("work-index.png", {
      animations: "disabled",
      caret: "hide",
    });
  });

  test("studio founder media composition", async ({ page }) => {
    await page.goto("/studio");
    const studioMedia = page.locator("main > section.bg-navy").first();
    await studioMedia.scrollIntoViewIfNeeded();
    await expect(studioMedia).toHaveScreenshot("studio-founder-media.png", {
      animations: "disabled",
      caret: "hide",
    });
  });
});
