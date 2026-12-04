/**
 * Compile-time checks, run by `npm run typecheck` (never imported at runtime).
 * Each `@ts-expect-error` fails the typecheck if the type stops rejecting
 * the broken Case Study below it.
 */
import type { CaseStudy, OutcomeStatement } from "./case-study-types";

const valid = {
  slug: "example",
  title: "Example",
  summary: "Example",
  order: 99,
  problem: ["Problem"],
  contribution: ["Contribution"],
  methodsAndTools: ["Method"],
  outcome: [{ tag: "qualitative", text: "Outcome" }],
  diagram: "tv-store-journey",
  seo: { title: "Example", description: "Example" },
} as const satisfies CaseStudy;

// @ts-expect-error an Outcome statement must carry a tag
export const untagged: OutcomeStatement = { text: "Untagged claim" };

// @ts-expect-error tags are limited to qualitative, scope and estimate
export const badTag: OutcomeStatement = { tag: "measured", text: "Claim" };

// @ts-expect-error the Outcome must have at least one statement
export const emptyOutcome: CaseStudy = { ...valid, outcome: [] };

// @ts-expect-error Contribution is required
export const noContribution: CaseStudy = { ...valid, contribution: undefined };

// @ts-expect-error Problem is required
export const noProblem: CaseStudy = { ...valid, problem: undefined };
