import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright config (blueprint 28). Critical-journey E2E, axe accessibility, and
 * four-viewport visual-regression coverage. To run:
 *   npx playwright install
 *   npm run test:e2e
 * Visual baselines must be generated once in a consistent environment
 * (`--update-snapshots`) and reviewed before they are trusted.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: "mobile-375", use: { viewport: { width: 375, height: 812 } } },
    { name: "tablet-768", use: { viewport: { width: 768, height: 1024 } } },
    {
      name: "desktop-1280",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 860 } },
    },
    { name: "wide-1440", use: { viewport: { width: 1440, height: 1000 } } },
    {
      name: "reduced-motion",
      use: { viewport: { width: 1280, height: 860 }, contextOptions: { reducedMotion: "reduce" } },
    },
  ],
});
