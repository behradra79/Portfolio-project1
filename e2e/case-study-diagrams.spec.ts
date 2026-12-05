import { expect, test } from "@playwright/test";

const DIAGRAMS = [
  {
    path: "/work/tv-store-journey-mapping",
    name: /Viewer journey/,
    description: [
      /Browse/,
      /Package detail/,
      /Purchase/,
      /Access/,
      /Smart TV/,
      /web/,
      /mobile/,
      /differences/i,
    ],
  },
  {
    path: "/work/streaming-usage-and-error-analytics",
    name: /dashboards/i,
    description: [
      /Watch time by channel \/ show \/ genre/,
      /Errors by device \/ region \/ network/,
      /no values/i,
    ],
  },
  {
    path: "/work/ai-assisted-operator-guides",
    name: /manual drafting/i,
    description: [/3–4 hours/, /90 minutes/, /30 minutes/, /estimated/i],
  },
  {
    path: "/work/this-portfolio",
    name: /how this site is built/i,
    description: [/data files/i, /pages/i, /deploy/i],
  },
] as const;

const AI_PATH = "/work/ai-assisted-operator-guides";

test.describe("Case Study diagrams", () => {
  for (const { path, name, description } of DIAGRAMS) {
    test(`${path} shows its diagram with a text alternative`, async ({
      page,
    }) => {
      await page.goto(path);
      const figure = page.getByRole("figure", { name });
      await expect(figure).toBeVisible();
      for (const text of description) {
        await expect(figure).toHaveAccessibleDescription(text);
      }
    });

    test(`${path} diagram ${path === AI_PATH ? "labels its numbers as estimated" : "shows no numbers"}`, async ({
      page,
    }) => {
      await page.goto(path);
      const figure = page.getByRole("figure", { name });
      const visibleText = await figure.innerText();
      const fullText = await figure.textContent();
      if (path === AI_PATH) {
        expect(visibleText).toMatch(/\d/);
        expect(visibleText).toMatch(/Estimated/);
        // Every row that shows a figure carries its own "Estimated" label.
        const rows = figure.locator("[data-estimate-row]");
        await expect(rows).toHaveCount(2);
        for (const row of await rows.all()) {
          await expect(row).toContainText(/\d/);
          await expect(row.getByText("Estimated", { exact: true })).toBeVisible();
        }
      } else {
        expect(fullText).not.toMatch(/\d/);
      }
    });

    for (const width of [375, 768, 1280]) {
      test(`${path} diagram fits without horizontal scroll at ${width}px`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const figure = page.getByRole("figure", { name });
        await expect(figure).toBeVisible();
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
        const box = await figure.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      });
    }
  }
});
