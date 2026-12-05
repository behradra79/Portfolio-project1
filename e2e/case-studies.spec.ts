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

const CASE_STUDIES = [
  {
    path: "/work/tv-store-journey-mapping",
    title: "Cross-platform journey mapping for an OTT storefront",
    pageTitle:
      "TV Store journey mapping across Smart TV, web and mobile · Behrad Rahmani",
    description: /Viewer journeys across Smart TV, web and mobile/,
  },
  {
    path: "/work/streaming-usage-and-error-analytics",
    title:
      "Turning streaming usage and error data into product and engineering decisions",
    pageTitle:
      "Streaming usage and error dashboards for product decisions · Behrad Rahmani",
    description: /180 days of streaming usage data/,
  },
  {
    path: "/work/ai-assisted-operator-guides",
    title: "An AI-assisted, human-reviewed workflow for product documentation",
    pageTitle: "AI-assisted, human-reviewed Operator Guides · Behrad Rahmani",
    description: /AI-assisted drafting with human review/,
  },
  {
    path: "/work/this-portfolio",
    title: "Designing and shipping this portfolio",
    pageTitle: "Designing and shipping this portfolio · Behrad Rahmani",
    description: /spec-and-tickets workflow/,
  },
] as const;

test.describe("all four Case Studies", () => {
  test("home page lists the four cards in the agreed order", async ({
    page,
  }) => {
    await page.goto("/");
    const work = page.getByRole("region", { name: "Selected work" });
    await expect(work.getByRole("article").getByRole("heading")).toHaveText(
      CASE_STUDIES.map((c) => c.title),
    );
  });

  CASE_STUDIES.forEach((caseStudy, index) => {
    const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

    test(`${caseStudy.path} loads with its own title and description`, async ({
      page,
    }) => {
      const response = await page.goto(caseStudy.path);
      expect(response?.ok()).toBe(true);
      await expect(page).toHaveTitle(caseStudy.pageTitle);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        caseStudy.description,
      );
      await expect(
        page.getByRole("heading", { level: 1, name: caseStudy.title }),
      ).toBeVisible();
    });

    test(`${caseStudy.path} links to the next Case Study`, async ({ page }) => {
      await page.goto(caseStudy.path);
      await page
        .getByRole("navigation", { name: "Next Case Study" })
        .getByRole("link", { name: next.title })
        .click();
      await expect(page).toHaveURL(next.path);
    });
  });

  test("the AI workflow page labels its figures as estimated", async ({
    page,
  }) => {
    await page.goto("/work/ai-assisted-operator-guides");
    const outcome = page.getByRole("region", { name: "Outcome" });
    const items = outcome.getByRole("listitem");
    await expect(items).toHaveCount(2);
    for (const item of await items.all()) {
      await expect(item.getByText("Estimated", { exact: true })).toBeVisible();
    }
    await expect(outcome).toContainText("90 minutes");
  });

  test("only the portfolio page shows Live site and Source code links", async ({
    page,
  }) => {
    for (const { path } of CASE_STUDIES) {
      await page.goto(path);
      const live = page.getByRole("link", { name: "Live site" });
      const source = page.getByRole("link", { name: "Source code" });
      if (path === "/work/this-portfolio") {
        await expect(live).toHaveAttribute("href", /^https:\/\//);
        await expect(source).toHaveAttribute(
          "href",
          /^https:\/\/github\.com\//,
        );
      } else {
        await expect(live).toHaveCount(0);
        await expect(source).toHaveCount(0);
      }
    }
  });
});

test.describe("Case Study layouts", () => {
  for (const { path } of CASE_STUDIES.slice(1)) {
    for (const width of [375, 768, 1280]) {
      test(`${path} has no horizontal scroll at ${width}px`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});
