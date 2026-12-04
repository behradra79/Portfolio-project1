import { describe, expect, it } from "vitest";
import { getCaseStudies, getCaseStudy } from "@/content";

const TV_STORE_SLUG = "tv-store-journey-mapping";

describe("Case Studies", () => {
  it("lists the TV Store Case Study first", () => {
    const [first] = getCaseStudies();
    expect(first.slug).toBe(TV_STORE_SLUG);
    expect(first.title).toBe(
      "Cross-platform journey mapping for an OTT storefront",
    );
  });

  it("lists Case Studies in ascending display order", () => {
    const orders = getCaseStudies().map((c) => c.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it("finds a Case Study by slug", () => {
    expect(getCaseStudy(TV_STORE_SLUG)?.title).toBe(
      "Cross-platform journey mapping for an OTT storefront",
    );
  });

  it("finds nothing for an unknown slug", () => {
    expect(getCaseStudy("no-such-case-study")).toBeUndefined();
  });

  it("has unique, URL-safe slugs", () => {
    const slugs = getCaseStudies().map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  describe.each(getCaseStudies().map((c) => [c.slug, c] as const))(
    "%s",
    (_slug, caseStudy) => {
      it("has a title and card summary", () => {
        expect(caseStudy.title.trim()).not.toBe("");
        expect(caseStudy.summary.trim()).not.toBe("");
      });

      it("has every Arc part filled in", () => {
        for (const part of [
          caseStudy.problem,
          caseStudy.contribution,
          caseStudy.methodsAndTools,
        ]) {
          expect(part.length).toBeGreaterThan(0);
          for (const text of part) expect(text.trim()).not.toBe("");
        }
        expect(caseStudy.outcome.length).toBeGreaterThan(0);
      });

      it("tags every Outcome statement", () => {
        for (const statement of caseStudy.outcome) {
          expect(["qualitative", "scope", "estimate"]).toContain(
            statement.tag,
          );
          expect(statement.text.trim()).not.toBe("");
        }
      });

      it("has an SEO title and description", () => {
        expect(caseStudy.seo.title.trim()).not.toBe("");
        expect(caseStudy.seo.description.trim()).not.toBe("");
      });

      it("names a diagram", () => {
        expect(caseStudy.diagram.trim()).not.toBe("");
      });
    },
  );
});

describe("TV Store Case Study", () => {
  const tvStore = getCaseStudy(TV_STORE_SLUG)!;

  it("has a qualitative-only Outcome", () => {
    expect(tvStore.outcome.map((s) => s.tag)).toEqual(
      tvStore.outcome.map(() => "qualitative"),
    );
  });

  it("has no live site or source code links", () => {
    expect(tvStore.links?.liveSite).toBeUndefined();
    expect(tvStore.links?.sourceCode).toBeUndefined();
  });

  it("uses the glossary's terms and avoids the ones it rules out", () => {
    const copy = [
      tvStore.title,
      tvStore.summary,
      ...tvStore.problem,
      ...tvStore.contribution,
      ...tvStore.methodsAndTools,
      ...tvStore.outcome.map((s) => s.text),
      tvStore.seo.title,
      tvStore.seo.description,
    ].join("\n");
    for (const term of ["TV Store", "Viewer", "Operator"]) {
      expect(copy).toContain(term);
    }
    expect(copy).not.toMatch(/\b(client|customer|subscriber|marketplace)s?\b/i);
  });

  it("claims no release status or commercial impact", () => {
    const outcome = tvStore.outcome.map((s) => s.text).join("\n");
    expect(outcome).not.toMatch(
      /\b(launch|launched|released|shipped|live|revenue|sales|conversion)\b/i,
    );
    expect(outcome).not.toMatch(/\d/);
  });
});
