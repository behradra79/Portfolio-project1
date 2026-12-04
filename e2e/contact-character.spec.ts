import { expect, test } from "@playwright/test";

const BUBBLE_TEXT = "Hey! Hiring a Product Owner for streaming? Let's talk.";

test.describe("contact character", () => {
  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("is already standing with the speech bubble showing", async ({
      page,
    }) => {
      await page.goto("/");
      const contact = page.getByRole("region", { name: "Contact" });
      const character = contact.getByTestId("contact-character");

      // No scrolling and no waiting for an animation: the end state is the
      // initial state.
      await expect(character).toBeVisible({ timeout: 1_000 });
      await expect(character).toHaveAttribute("data-pose", "standing", {
        timeout: 1_000,
      });
      await expect(character).toHaveAttribute("aria-hidden", "true");
      await expect(contact.getByText(BUBBLE_TEXT)).toBeVisible({
        timeout: 1_000,
      });
    });
  });

  test("walks in when the contact section is reached and ends standing", async ({
    page,
  }) => {
    await page.goto("/");
    const contact = page.getByRole("region", { name: "Contact" });
    await contact.scrollIntoViewIfNeeded();
    const character = contact.getByTestId("contact-character");
    await expect(character).toHaveAttribute("data-pose", "standing", {
      timeout: 5_000,
    });
    await expect(contact.getByText(BUBBLE_TEXT)).toBeVisible();
  });

  for (const width of [375, 768, 1280]) {
    test(`never blocks the contact buttons at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const contact = page.getByRole("region", { name: "Contact" });
      await contact.scrollIntoViewIfNeeded();
      // Wait for the walk-in to finish so the final layout is checked too.
      await expect(contact.getByTestId("contact-character")).toHaveAttribute(
        "data-pose",
        "standing",
        { timeout: 5_000 },
      );
      for (const name of [/email/i, /linkedin/i]) {
        // A trial click fails if another element would receive the click.
        await contact
          .getByRole("link", { name })
          .first()
          .click({ trial: true, timeout: 2_000 });
      }
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
