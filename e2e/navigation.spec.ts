import { expect, test, type Page } from "@playwright/test";

const CASE_STUDY_PATH = "/work/tv-store-journey-mapping";
const LINKEDIN_HREF = "https://www.linkedin.com/in/behrad-rahmani/";

const NAV_TARGETS = [
  { name: "Work", url: /\/#work$/, region: "Selected work" },
  { name: "Skills", url: /\/#skills$/, region: "Skills" },
  { name: "About", url: /\/about$/, heading: "About me" },
  { name: "Contact", url: /\/#contact$/, region: "Contact" },
] as const;

const VIEWPORTS = [
  { label: "desktop", width: 1280, height: 900 },
  { label: "mobile", width: 375, height: 812 },
] as const;

function siteNav(page: Page) {
  return page
    .getByRole("banner")
    .getByRole("navigation", { name: "Main" });
}

async function openMenuIfCollapsed(page: Page) {
  const toggle = page.getByRole("button", { name: "Menu" });
  if (await toggle.isVisible()) {
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  }
}

for (const viewport of VIEWPORTS) {
  test.describe(`site navigation (${viewport.label})`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const startPath of ["/", CASE_STUDY_PATH]) {
      for (const target of NAV_TARGETS) {
        test(`${target.name} is reachable from ${startPath}`, async ({
          page,
        }) => {
          await page.goto(startPath);
          await openMenuIfCollapsed(page);
          await siteNav(page).getByRole("link", { name: target.name }).click();
          await expect(page).toHaveURL(target.url);
          if ("region" in target) {
            await expect(
              page.getByRole("region", { name: target.region }),
            ).toBeInViewport();
          } else {
            await expect(
              page.getByRole("heading", { level: 1, name: target.heading }),
            ).toBeVisible();
          }
        });
      }
    }

    test("LinkedIn is reachable from the header", async ({ page }) => {
      await page.goto(CASE_STUDY_PATH);
      await openMenuIfCollapsed(page);
      const linkedIn = page
        .getByRole("banner")
        .getByRole("link", { name: /linkedin/i });
      await expect(linkedIn).toBeVisible();
      await expect(linkedIn).toHaveAttribute("href", LINKEDIN_HREF);
    });

    test("skip link is the first focusable element and moves focus to main", async ({
      page,
    }) => {
      await page.goto(CASE_STUDY_PATH);
      const skip = page.getByRole("link", { name: "Skip to content" });
      await expect(skip).not.toBeInViewport();
      await page.keyboard.press("Tab");
      await expect(skip).toBeFocused();
      await expect(skip).toBeInViewport();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("main")).toBeFocused();
    });

    test("interactive elements in the header show a visible focus ring", async ({
      page,
    }) => {
      await page.goto("/");
      const header = page.getByRole("banner");
      const focusables = header.locator("a:visible, button:visible");
      const count = await focusables.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const el = focusables.nth(i);
        await el.focus();
        await page.keyboard.press("Shift+Tab");
        await page.keyboard.press("Tab");
        await expect(el).toBeFocused();
        const outline = await el.evaluate((node) => {
          const s = getComputedStyle(node);
          return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
        });
        expect(outline.style).not.toBe("none");
        expect(outline.width).toBeGreaterThanOrEqual(2);
      }
    });
  });
}

test.describe("desktop nav bar", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test("shows every item without a menu button, Contact highlighted", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
    for (const { name } of NAV_TARGETS) {
      await expect(siteNav(page).getByRole("link", { name })).toBeVisible();
    }
    const bg = (name: string) =>
      siteNav(page)
        .getByRole("link", { name })
        .evaluate((node) => getComputedStyle(node).backgroundColor);
    expect(await bg("Contact")).not.toBe(await bg("Work"));
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("is a disclosure that announces its state and controls the menu", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(siteNav(page).getByRole("link", { name: "Work" })).toBeHidden();

    const controls = await toggle.getAttribute("aria-controls");
    expect(controls).toBeTruthy();

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator(`[id="${controls}"]`);
    await expect(menu.getByRole("link", { name: "Work" })).toBeVisible();

    await page.keyboard.press("Space");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("keyboard: Tab moves into the open menu, Escape closes it and returns focus", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(
      siteNav(page).getByRole("link", { name: "Work" }),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await expect(siteNav(page).getByRole("link", { name: "Work" })).toBeHidden();
  });

  test("closes after navigating", async ({ page }) => {
    await page.goto(CASE_STUDY_PATH);
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await siteNav(page).getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL(/\/#skills$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(siteNav(page).getByRole("link", { name: "Work" })).toBeHidden();
  });

  test("closes after an in-page jump on the home page", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await siteNav(page).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
