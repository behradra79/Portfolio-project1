import type { ReactElement } from "react";
import type { CaseStudyDiagramId } from "@/content";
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

/** The diagram a Case Study's diagram identifier names. */
export function getDiagram(id: CaseStudyDiagramId): ReactElement {
  return DIAGRAMS[id];
}
