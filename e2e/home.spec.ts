import { expect, test } from "@playwright/test";

const EMAIL_HREF = "mailto:behrad.ra79@gmail.com";
const LINKEDIN_HREF = "https://www.linkedin.com/in/behrad-rahmani/";

test.describe("home page", () => {
  test("hero shows name, title, pitch, location and an Email me button", async ({
    page,
  }) => {
    await page.goto("/");
    const hero = page.getByRole("main").locator("section").first();
    await expect(
      page.getByRole("heading", { level: 1, name: "Behrad Rahmani" }),
    ).toBeVisible();
    await expect(
      hero.getByText("Associate Product Manager · OTT & IPTV"),
    ).toBeVisible();
    await expect(
      hero.getByText("Based in Tehran · works with a team in Zagreb"),
    ).toBeVisible();
    await expect(
      hero.getByText(/requirements and backlog priorities/),
    ).toBeVisible();
    await expect(
      hero.getByRole("link", { name: "Email me" }),
    ).toHaveAttribute("href", EMAIL_HREF);
  });

  test("has header, main and footer landmarks and a single h1", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
  });

  for (const region of ["contact", "footer"] as const) {
    test(`${region} offers email, LinkedIn and the CV`, async ({
      page,
    }) => {
      await page.goto("/");
      const scope =
        region === "contact"
          ? page.getByRole("region", { name: "Contact" })
          : page.getByRole("contentinfo");

      await expect(
        scope.getByRole("link", { name: /email/i }).first(),
      ).toHaveAttribute("href", EMAIL_HREF);

      const linkedIn = scope.getByRole("link", { name: /linkedin/i });
      await expect(linkedIn).toHaveAttribute("href", LINKEDIN_HREF);
      await expect(linkedIn).toHaveAttribute("target", "_blank");
      await expect(linkedIn).toHaveAttribute("rel", /noopener/);

      await expect(
        scope.getByRole("link", { name: /\bCV\b/ }).first(),
      ).toHaveAttribute("href", "/behrad-rahmani-cv.pdf");
    });
  }

  test("serves the CV PDF", async ({ request }) => {
    const response = await request.get("/behrad-rahmani-cv.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  for (const width of [375, 768, 1280]) {
    test(`has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
