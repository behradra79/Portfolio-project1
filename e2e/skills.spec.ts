import { expect, test } from "@playwright/test";

const GROUPS = [
  "Product Management & Delivery",
  "Research & Product Analytics",
  "Communication & Documentation",
  "AI & Workflow Automation",
  "Tools",
];

const LOGO_TOOLS = ["Jira", "Confluence", "Figma", "Python", "Claude"];
const TEXT_TOOLS = [
  "Canva",
  "Microsoft Excel",
  "Microsoft Power BI",
  "Google Workspace",
  "Clarity",
  "SQL",
  "ChatGPT",
];

test.describe("skills section", () => {
  test("shows the five skill groups at #skills", async ({ page }) => {
    await page.goto("/#skills");
    const skills = page.getByRole("region", { name: "Skills" });
    await expect(skills).toHaveAttribute("id", "skills");
    for (const group of GROUPS) {
      await expect(
        skills.getByRole("heading", { level: 3, name: group }),
      ).toBeVisible();
    }
    await expect(
      skills.getByText("Roadmap planning and backlog prioritization"),
    ).toBeVisible();
    await expect(
      skills.getByText("AI output evaluation and human review"),
    ).toBeVisible();
  });

  test("comes after the hero and before Contact", async ({ page }) => {
    await page.goto("/");
    const ids = await page
      .locator("main section[id]")
      .evaluateAll((sections) => sections.map((s) => s.id));
    expect(ids.indexOf("skills")).toBeGreaterThanOrEqual(0);
    expect(ids.indexOf("skills")).toBeLessThan(ids.indexOf("contact"));
  });

  test("shows decorative logos only for the Tools that have one", async ({
    page,
  }) => {
    await page.goto("/");
    const skills = page.getByRole("region", { name: "Skills" });
    const tools = skills.getByRole("list", { name: "Tools" });

    for (const name of [...LOGO_TOOLS, ...TEXT_TOOLS]) {
      await expect(tools.getByRole("listitem").filter({ hasText: name }))
        .toHaveCount(1);
    }

    for (const name of LOGO_TOOLS) {
      const logo = tools
        .getByRole("listitem")
        .filter({ hasText: name })
        .locator("svg");
      await expect(logo).toHaveCount(1);
      await expect(logo).toHaveAttribute("aria-hidden", "true");
    }
    for (const name of TEXT_TOOLS) {
      await expect(
        tools.getByRole("listitem").filter({ hasText: name }).locator("svg"),
      ).toHaveCount(0);
    }

    // Logos appear nowhere else, and no ratings or progress bars exist.
    await expect(skills.locator("svg")).toHaveCount(LOGO_TOOLS.length);
    await expect(skills.getByRole("progressbar")).toHaveCount(0);
    await expect(skills.getByRole("meter")).toHaveCount(0);
  });

  for (const width of [375, 768, 1280]) {
    test(`skills section fits without horizontal scroll at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#skills");
      const overflow = await page
        .getByRole("region", { name: "Skills" })
        .evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
