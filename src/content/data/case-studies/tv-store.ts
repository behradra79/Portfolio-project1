import type { CaseStudy } from "../../case-study-types";

export const tvStore = {
  slug: "tv-store-journey-mapping",
  title: "Cross-platform journey mapping for an OTT storefront",
  summary:
    "Researching how a TV Store should work in a white-label OTT app, then mapping Viewer journeys across Smart TV, web and mobile into per-app requirements.",
  order: 1,
  problem: [
    "A white-label OTT app lets each Operator run a TV service under its own brand. Inside it, the TV Store is where Viewers browse and buy channel packages, add-ons and content.",
    "The TV Store had to work on Smart TV, web and mobile, but the existing Viewer journeys on each platform had grown separately. There was no single picture of how browsing, choosing a package, buying and getting access actually worked on each one, or where they differed.",
    "Without that picture, requirements risked being written for one platform and quietly not fitting another.",
  ],
  contribution: [
    "I researched how a TV Store in a white-label OTT app should look and work.",
    "I mapped the existing Viewer journeys on Smart TV, web and mobile, from browsing the TV Store to choosing a package, purchasing it and getting access.",
    "I documented the differences between the platforms side by side, so they were visible in one place rather than discovered one app at a time.",
    "I wrote requirements for each app based on that research and those journey maps. Design and engineering owned the visual design and the build; my part was the research, the journey mapping and the requirements.",
  ],
  methodsAndTools: [
    "Research into how a TV Store in an OTT app should look and work",
    "Viewer journey mapping across Smart TV, web and mobile",
    "Side-by-side documentation of platform differences",
    "Per-app requirements writing",
  ],
  outcome: [
    {
      tag: "qualitative",
      text: "One shared map of the Viewer journey on Smart TV, web and mobile, with the platform differences documented in one place.",
    },
    {
      tag: "qualitative",
      text: "Requirements written for each app, giving design and engineering a per-platform basis to work from instead of one generic description.",
    },
  ],
  diagram: "tv-store-journey",
  seo: {
    title: "TV Store journey mapping across Smart TV, web and mobile",
    description:
      "Case Study: how Behrad Rahmani researched an OTT TV Store, mapped Viewer journeys across Smart TV, web and mobile, and turned the differences into per-app requirements.",
  },
} as const satisfies CaseStudy;
