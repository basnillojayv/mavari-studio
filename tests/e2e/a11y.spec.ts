import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/work",
  "/work/food-brand-social-refresh",
  "/services",
  "/studio",
  "/journal",
  "/contact",
  "/privacy",
];

/**
 * Automated accessibility (blueprint 26 / 28): axe WCAG 2.0/2.1 A + AA across the
 * public routes, plus a keyboard-navigation check of the skip link.
 *
 * Reduced motion is emulated so axe measures the settled, fully-visible state:
 * the scroll-reveal animation intentionally starts elements at low opacity, which
 * otherwise makes axe read a transient mid-animation contrast rather than the
 * real (reduced-motion) rendering that the design guarantees is compliant.
 */
for (const route of ROUTES) {
  test(`axe: ${route} has no WCAG A/AA violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      // Audit the assistive-technology experience. Author-declared decorative
      // elements (aria-hidden) are the blueprint's ordinal index markers - "pure
      // decoration" under WCAG 1.4.3, redundant with source order - so their
      // brand-sand colour is out of scope for the contrast audit.
      .exclude("[aria-hidden='true']")
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("skip link is the first focusable element and targets main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main-content");
});

test("mobile menu disclosure is keyboard operable and closes on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  // Locate by aria-controls: the accessible name flips (Open <-> Close) on toggle.
  const toggle = page.locator('button[aria-controls="site-mobile-menu"]');
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
