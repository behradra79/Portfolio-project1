import { expect, test } from "@playwright/test";

const TV_STORE_TITLE = "Cross-platform journey mapping for an OTT storefront";
const TV_STORE_PATH = "/work/tv-store-journey-mapping";

test.describe("Selected work", () => {
  test("home page shows the TV Store card, which opens its Case Study", async ({
    page,
  }) => {
    await page.goto("/");
    const work = page.getByRole("region", { name: "Selected work" });
    await expect(
      work.getByRole("heading", { level: 2, name: "Selected work" }),
    ).toBeVisible();

    const card = work.getByRole("article").filter({ hasText: TV_STORE_TITLE });
    await expect(
      card.getByRole("heading", { level: 3, name: TV_STORE_TITLE }),
    ).toBeVisible();
    await expect(card.getByText(/Smart TV, web and mobile/)).toBeVisible();

    await card.getByRole("link", { name: TV_STORE_TITLE }).click();
    await expect(page).toHaveURL(TV_STORE_PATH);
    await expect(
      page.getByRole("heading", { level: 1, name: TV_STORE_TITLE }),
    ).toBeVisible();
  });
});

test.describe("TV Store Case Study page", () => {
  test("has its own title and description", async ({ page }) => {
    await page.goto(TV_STORE_PATH);
    await expect(page).toHaveTitle(
      "TV Store journey mapping across Smart TV, web and mobile · Behrad Rahmani",
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Viewer journeys across Smart TV, web and mobile/,
    );
  });

  test("tells the Arc in order under one h1", async ({ page }) => {
    await page.goto(TV_STORE_PATH);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("main").locator("h2")).toHaveText([
      "Problem",
      "Contribution",
      "Methods & Tools",
      "Outcome",
    ]);
    const outcome = page.getByRole("region", { name: "Outcome" });
    await expect(outcome.getByRole("listitem").first()).toBeVisible();
  });

  for (const width of [375, 768, 1280]) {
    test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(TV_STORE_PATH);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("not found", () => {
  test("an unknown Case Study slug shows the styled not-found page", async ({
    page,
  }) => {
    // With Cache Components the static shell streams first, so the HTTP
    // status stays 200; Next marks the page noindex instead.
    await page.goto("/work/no-such-case-study");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: /home/i }).click();
    await expect(page).toHaveURL("/");
  });
});
