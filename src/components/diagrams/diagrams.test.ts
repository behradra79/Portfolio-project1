import { describe, expect, it } from "vitest";
import { getCaseStudies } from "@/content";
import { getDiagram } from "./CaseStudyDiagram";

describe("Case Study diagrams", () => {
  it.each(getCaseStudies().map((c) => [c.slug, c.diagram] as const))(
    "%s's diagram identifier maps to an existing diagram",
    (_slug, diagramId) => {
      expect(getDiagram(diagramId)).toBeDefined();
    },
  );

  it("finds nothing for an unknown identifier", () => {
    expect(getDiagram("no-such-diagram")).toBeUndefined();
  });

  it("gives every Case Study a different diagram", () => {
    const ids = getCaseStudies().map((c) => c.diagram);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
