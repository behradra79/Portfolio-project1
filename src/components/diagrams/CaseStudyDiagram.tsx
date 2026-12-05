import type { ReactElement } from "react";
import type { CaseStudyDiagramId } from "@/content/case-study-types";
import { AiDocsWorkflowDiagram } from "./AiDocsWorkflowDiagram";
import { PortfolioBuildDiagram } from "./PortfolioBuildDiagram";
import { TvStoreJourneyDiagram } from "./TvStoreJourneyDiagram";
import { UsageAndErrorDashboardsDiagram } from "./UsageAndErrorDashboardsDiagram";

const DIAGRAMS = {
  "tv-store-journey": <TvStoreJourneyDiagram />,
  "usage-and-error-dashboards": <UsageAndErrorDashboardsDiagram />,
  "ai-docs-workflow": <AiDocsWorkflowDiagram />,
  "portfolio-build": <PortfolioBuildDiagram />,
} as const satisfies Record<CaseStudyDiagramId, ReactElement>;

/** The diagram a Case Study's diagram identifier names, if one exists. */
export function getDiagram(id: string): ReactElement | undefined {
  return Object.hasOwn(DIAGRAMS, id)
    ? DIAGRAMS[id as CaseStudyDiagramId]
    : undefined;
}
