import type { CaseStudy } from "../../case-study-types";
import { aiDocsWorkflow } from "./ai-docs-workflow";
import { analytics } from "./analytics";
import { portfolio } from "./portfolio";
import { tvStore } from "./tv-store";

/** All Case Studies. Add new ones here; display order comes from `order`. */
export const caseStudies: readonly CaseStudy[] = [
  tvStore,
  analytics,
  aiDocsWorkflow,
  portfolio,
];
