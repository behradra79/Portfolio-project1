import type { CaseStudy } from "../../case-study-types";

export const analytics = {
  slug: "streaming-usage-and-error-analytics",
  title:
    "Turning streaming usage and error data into product and engineering decisions",
  summary:
    "Building dashboards over 180 days of product usage data to show what Viewers watch and where errors cluster across devices, regions and networks.",
  order: 2,
  problem: [
    "A streaming product produces a steady flow of usage and error data, but raw data does not answer product questions on its own.",
    "Feature discussions needed a clear view of which channels, shows and genres Viewers actually spent their time on. Engineering needed to see where errors were happening, and how often, before it could narrow down why.",
  ],
  contribution: [
    "I built dashboards in Excel and in UStatia, an internal analytics platform, using 180 days of product usage data.",
    "I ranked channels, shows and genres by watch time, so the most-watched content was visible at a glance.",
    "I set up dashboards that grouped errors by type and compared how often they occurred across devices, regions and networks.",
    "I brought these views into feature discussions and shared the error comparisons with engineering. Engineering owned the investigation and the fixes; my part was the analysis and the dashboards.",
  ],
  methodsAndTools: [
    "Excel dashboards",
    "UStatia, an internal analytics platform",
    "Ranking content by watch time",
    "Grouping errors by type and comparing frequency across devices, regions and networks",
  ],
  outcome: [
    {
      tag: "scope",
      text: "Dashboards covering 180 days of product usage data.",
    },
    {
      tag: "qualitative",
      text: "The watch-time rankings informed feature discussions with a shared view of what Viewers watch.",
    },
    {
      tag: "qualitative",
      text: "The error comparisons helped engineering narrow down the likely causes of errors.",
    },
  ],
  diagram: "usage-and-error-dashboards",
  seo: {
    title: "Streaming usage and error dashboards for product decisions",
    description:
      "Case Study: how Behrad Rahmani built dashboards over 180 days of streaming usage data, ranking content by watch time and comparing errors across devices, regions and networks.",
  },
} as const satisfies CaseStudy;
