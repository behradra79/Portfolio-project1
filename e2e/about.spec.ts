import { expect, test } from "@playwright/test";

test.describe("about", () => {
  test("home About teaser links to the About page", async ({ page }) => {
    await page.goto("/");
    const teaser = page.locator("#about");
    await expect(teaser.getByRole("heading", { name: "About" })).toBeVisible();
    await teaser.getByRole("link", { name: /about me/i }).click();
    await expect(page).toHaveURL(/\/about\/?$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /about/i }),
    ).toBeVisible();
  });

  test("About page has its own title, description and sections", async ({
    page,
  }) => {
    const response = await page.goto("/about");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/^About/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /industrial engineering/i,
    );
    await expect(page.locator("h1")).toHaveCount(1);
    for (const name of ["Learning journey", "Interests", "Work", "Education"]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("timelines list entries newest first, years only", async ({ page }) => {
    await page.goto("/about");
    const work = page.getByRole("region", { name: "Work" }).getByRole("listitem");
    await expect(work).toHaveCount(5);
    await expect(work.first()).toContainText("Associate Product Manager");
    await expect(work.first()).toContainText("2026–present");
    await expect(work.last()).toContainText("SnappTrip");
    await expect(work.last()).toContainText("2021");

    const education = page
      .getByRole("region", { name: "Education" })
      .getByRole("listitem");
    await expect(education).toHaveCount(2);
    await expect(education.first()).toContainText("Tarbiat Modares University");
    await expect(education.last()).toContainText("2018–2023");
  });

  test("timelines sit side by side on desktop and stack on mobile", async ({
    page,
  }) => {
    const boxes = async () => {
      const work = await page.getByRole("region", { name: "Work" }).boundingBox();
      const edu = await page
        .getByRole("region", { name: "Education" })
        .boundingBox();
      return { work: work!, edu: edu! };
    };

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/about");
    const desktop = await boxes();
    expect(desktop.edu.x).toBeGreaterThan(desktop.work.x);
    expect(Math.abs(desktop.edu.y - desktop.work.y)).toBeLessThan(2);

    await page.setViewportSize({ width: 375, height: 900 });
    const mobile = await boxes();
    expect(mobile.edu.y).toBeGreaterThan(mobile.work.y + mobile.work.height - 1);
  });

  for (const width of [375, 768, 1280]) {
    test(`About page has no horizontal scroll at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/about");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
