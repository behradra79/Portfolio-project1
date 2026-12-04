import { expect, type Page, test } from "@playwright/test";

const starfield = (page: Page) => page.locator("canvas[data-starfield]");

async function snapshot(page: Page) {
  return starfield(page).evaluate((el) =>
    (el as HTMLCanvasElement).toDataURL(),
  );
}

async function waitForFirstFrame(page: Page) {
  await expect(starfield(page)).toHaveAttribute("data-ready", "true");
}

test.describe("starfield", () => {
  test("home page has one decorative starfield at full intensity, hidden from assistive technology", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(starfield(page)).toHaveCount(1);
    await expect(starfield(page)).toHaveAttribute("aria-hidden", "true");
    await expect(starfield(page)).toHaveAttribute(
      "data-intensity",
      "full",
    );
  });

  for (const path of ["/about", "/work/tv-store-journey-mapping"]) {
    test(`${path} has one calm starfield`, async ({ page }) => {
      await page.goto(path);
      await expect(starfield(page)).toHaveCount(1);
      await expect(starfield(page)).toHaveAttribute("aria-hidden", "true");
      await expect(starfield(page)).toHaveAttribute(
        "data-intensity",
        "calm",
      );
    });
  }

  test("never blocks clicks on the hero and contact links", async ({
    page,
  }) => {
    await page.goto("/");
    await waitForFirstFrame(page);
    await page.getByRole("link", { name: "Email me" }).click({ trial: true });
    const contact = page.getByRole("region", { name: "Contact" });
    await contact.scrollIntoViewIfNeeded();
    await contact
      .getByRole("link", { name: /linkedin/i })
      .click({ trial: true });
    await contact
      .getByRole("link", { name: /email/i })
      .first()
      .click({ trial: true });
  });

  test("animates when motion is allowed", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await waitForFirstFrame(page);
    const before = await snapshot(page);
    await page.waitForTimeout(500);
    expect(await snapshot(page)).not.toEqual(before);
  });

  test("shows a static frame with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await waitForFirstFrame(page);
    const before = await snapshot(page);
    await page.waitForTimeout(500);
    expect(await snapshot(page)).toEqual(before);
  });

  test("stops animating when reduced motion is switched on live", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await waitForFirstFrame(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(100);
    const before = await snapshot(page);
    await page.waitForTimeout(500);
    expect(await snapshot(page)).toEqual(before);
  });

  for (const width of [375, 768, 1280]) {
    test(`adds no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await waitForFirstFrame(page);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
