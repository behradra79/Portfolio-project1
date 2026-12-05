import { describe, expect, it, vi } from "vitest";
import { tvStore } from "./data/case-studies/tv-store";

// A site with a single Case Study: there is nothing to go "next" to.
vi.mock("./data/case-studies", () => ({ caseStudies: [tvStore] }));

const { getNextCaseStudy } = await import("@/content");

describe("next Case Study with only one Case Study", () => {
  it("has none, rather than pointing back at itself", () => {
    expect(getNextCaseStudy(tvStore.slug)).toBeUndefined();
  });
});
