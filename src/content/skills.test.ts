import * as simpleIcons from "simple-icons";
import { describe, expect, it } from "vitest";
import { getSkillGroups } from "@/content";

const iconSlugs = new Set(
  Object.values(simpleIcons).map((icon) => (icon as { slug: string }).slug),
);

describe("skill groups", () => {
  it("has the résumé's five groups, in order", () => {
    expect(getSkillGroups().map((group) => group.title)).toEqual([
      "Product Management & Delivery",
      "Research & Product Analytics",
      "Communication & Documentation",
      "AI & Workflow Automation",
      "Tools",
    ]);
  });

  it("gives every group concise, non-empty, unique labels", () => {
    for (const group of getSkillGroups()) {
      expect(group.items.length).toBeGreaterThan(0);
      const labels = group.items.map((item) => item.label);
      expect(new Set(labels).size).toBe(labels.length);
      for (const label of labels) {
        expect(label.trim()).toBe(label);
        expect(label.length).toBeGreaterThan(0);
        expect(label.length).toBeLessThanOrEqual(80);
      }
    }
  });

  it("lists the résumé's tools", () => {
    const tools = getSkillGroups().find((group) => group.title === "Tools");
    expect(tools?.items.map((item) => item.label)).toEqual([
      "Jira",
      "Confluence",
      "Figma",
      "Canva",
      "Microsoft Excel",
      "Microsoft Power BI",
      "Google Workspace",
      "Clarity",
      "SQL",
      "Python",
      "ChatGPT",
      "Claude",
    ]);
  });

  it("gives logos only to Jira, Confluence, Figma, Python and Claude in Tools", () => {
    const withLogo = getSkillGroups().flatMap((group) =>
      group.items
        .filter((item) => item.logo !== undefined)
        .map((item) => `${group.title}/${item.label}`),
    );
    expect(withLogo).toEqual([
      "Tools/Jira",
      "Tools/Confluence",
      "Tools/Figma",
      "Tools/Python",
      "Tools/Claude",
    ]);
  });

  it("uses only logo identifiers that exist in simple-icons", () => {
    const logos = getSkillGroups().flatMap((group) =>
      group.items.flatMap((item) => (item.logo ? [item.logo] : [])),
    );
    expect(logos.length).toBeGreaterThan(0);
    for (const logo of logos) expect(iconSlugs).toContain(logo);
  });
});
