/**
 * Case Study types. Every Case Study follows the Arc:
 * Problem → Contribution → Methods & Tools → Outcome.
 * The types make an incomplete Case Study or an untagged Outcome fail to
 * compile.
 */

/** A list that must contain at least one item. */
export type NonEmptyList<T> = readonly [T, ...T[]];

/**
 * How much weight an Outcome statement can bear:
 * - `qualitative`: a described result, no figure
 * - `scope`: the size of the work (e.g. how much data was covered)
 * - `estimate`: an estimated figure, always rendered labelled "estimated"
 */
export type OutcomeTag = "qualitative" | "scope" | "estimate";

export type OutcomeStatement = {
  readonly tag: OutcomeTag;
  readonly text: string;
};

/**
 * Identifies the conceptual diagram drawn for a Case Study. The diagrams
 * themselves are built separately; this only names which one to show.
 */
export type CaseStudyDiagramId =
  | "tv-store-journey"
  | "usage-and-error-dashboards"
  | "ai-docs-workflow"
  | "portfolio-build";

export type CaseStudyLinks = {
  readonly liveSite?: string;
  readonly sourceCode?: string;
};

export type CaseStudy = {
  /** URL segment: lowercase letters, digits and single hyphens. */
  readonly slug: string;
  /** General product-challenge title, free of client names. */
  readonly title: string;
  /** One-line summary shown on the Case Study card. */
  readonly summary: string;
  /** Display order on the home page, ascending. */
  readonly order: number;
  /** The situation and gap, before any work began. Paragraphs. */
  readonly problem: NonEmptyList<string>;
  /** What Behrad personally did, apart from the wider team. Paragraphs. */
  readonly contribution: NonEmptyList<string>;
  /** Techniques and software used. List items. */
  readonly methodsAndTools: NonEmptyList<string>;
  /** Documented results, each tagged. */
  readonly outcome: NonEmptyList<OutcomeStatement>;
  readonly diagram: CaseStudyDiagramId;
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
  /** External links. Only public work (the portfolio itself) has these. */
  readonly links?: CaseStudyLinks;
};
