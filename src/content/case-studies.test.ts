import { describe, expect, it } from "vitest";
import { getCaseStudies, getCaseStudy, getNextCaseStudy } from "@/content";

const TV_STORE_SLUG = "tv-store-journey-mapping";

const AGREED_ORDER = [
  "Cross-platform journey mapping for an OTT storefront",
  "Turning streaming usage and error data into product and engineering decisions",
  "An AI-assisted, human-reviewed workflow for product documentation",
  "Designing and shipping this portfolio",
];

describe("Case Studies", () => {
  it("has exactly four Case Studies, in the agreed order", () => {
    expect(getCaseStudies().map((c) => c.title)).toEqual(AGREED_ORDER);
  });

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
          expect(["qualitative", "scope", "estimate"]).toContain(statement.tag);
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

describe("AI workflow Case Study", () => {
  const aiWorkflow = getCaseStudies()[2];

  it("tags every figure in its Outcome as an estimate", () => {
    const withFigures = aiWorkflow.outcome.filter((s) => /\d/.test(s.text));
    expect(withFigures.length).toBeGreaterThan(0);
    for (const statement of withFigures) expect(statement.tag).toBe("estimate");
  });

  it("states the estimated time per guide and the manual comparison", () => {
    const outcome = aiWorkflow.outcome.map((s) => s.text).join("\n");
    expect(outcome).toMatch(/90 minutes/);
    expect(outcome).toMatch(/30 minutes of human review/);
    expect(outcome).toMatch(/3–4 hours/);
  });
});

describe("TV Store Case Study Problem", () => {
  it("states the approved framing: consistency across differing apps, no shared description", () => {
    const problem = getCaseStudy(TV_STORE_SLUG)!.problem.join("\n");
    expect(problem).toMatch(/consistently on Smart TV, web and mobile/);
    expect(problem).toMatch(/each app behaved differently/);
    expect(problem).toMatch(/no single shared description/);
    expect(problem).not.toMatch(/grown separately|quietly not fitting/);
  });
});

describe("AI workflow Case Study Contribution", () => {
  it("says Behrad writes the guides, built the workflow and reviews every draft himself", () => {
    const contribution = getCaseStudies()[2].contribution.join("\n");
    expect(contribution).toMatch(/I write the Operator Guides/);
    expect(contribution).toMatch(/I built a reusable workflow/);
    expect(contribution).toMatch(/I review every AI draft myself/);
  });
});

describe("Analytics Case Study", () => {
  it("names UStatia alongside Excel", () => {
    const text = [
      ...getCaseStudies()[1].contribution,
      ...getCaseStudies()[1].methodsAndTools,
    ].join("\n");
    expect(text).toMatch(/UStatia, an internal analytics platform/);
    expect(text).toMatch(/Excel/);
  });
});

describe("external links", () => {
  it("only the portfolio Case Study has live site or source code links", () => {
    const withLinks = getCaseStudies()
      .filter((c) => c.links?.liveSite || c.links?.sourceCode)
      .map((c) => c.title);
    expect(withLinks).toEqual(["Designing and shipping this portfolio"]);
  });

  it("the portfolio has both a live site and a source code link", () => {
    const { links } = getCaseStudies()[3];
    expect(links?.liveSite).toMatch(/^https:\/\//);
    expect(links?.sourceCode).toMatch(/^https:\/\/github\.com\//);
  });
});

describe("next Case Study", () => {
  it("follows the display order and wraps from the last to the first", () => {
    const titles = getCaseStudies().map((c) => getNextCaseStudy(c.slug)?.title);
    expect(titles).toEqual([...AGREED_ORDER.slice(1), AGREED_ORDER[0]]);
  });

  it("has none for an unknown slug", () => {
    expect(getNextCaseStudy("no-such-case-study")).toBeUndefined();
  });
});
