import { isValidElement } from "react";
import { describe, expect, it } from "vitest";
import { getCaseStudies } from "@/content";
import { getDiagram } from "./CaseStudyDiagram";

describe("Case Study diagrams", () => {
  it.each(getCaseStudies().map((c) => [c.slug, c.diagram] as const))(
    "%s's diagram identifier maps to a diagram",
    (_slug, diagramId) => {
      expect(isValidElement(getDiagram(diagramId))).toBe(true);
    },
  );

  it("gives every Case Study a different diagram", () => {
    const ids = getCaseStudies().map((c) => c.diagram);
    expect(new Set(ids).size).toBe(ids.length);
    const drawings = ids.map((id) => getDiagram(id).type);
    expect(new Set(drawings).size).toBe(ids.length);
  });
});
