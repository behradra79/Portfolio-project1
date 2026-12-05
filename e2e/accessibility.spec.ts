import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/about",
  "/work/tv-store-journey-mapping",
  "/work/streaming-usage-and-error-analytics",
  "/work/ai-assisted-operator-guides",
  "/work/this-portfolio",
  "/no-such-page",
];
const WIDTHS = [375, 768, 1280];
// WCAG 2.0, 2.1 and 2.2 at levels A and AA.
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("WCAG 2.2 AA (axe)", () => {
  for (const width of WIDTHS) {
    for (const path of ROUTES) {
      test(`${path} at ${width}px has no violations`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: "networkidle" });
        // Scroll through so in-view effects (e.g. the contact character) run.
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(500);

        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
        const summary = results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          targets: v.nodes.map((n) => n.target.join(" ")),
        }));
        expect(summary).toEqual([]);
      });
    }
  }
});
