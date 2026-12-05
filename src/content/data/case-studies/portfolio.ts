import { siteConfig } from "@/config/site";
import type { CaseStudy } from "../../case-study-types";

export const portfolio = {
  slug: "this-portfolio",
  title: "Designing and shipping this portfolio",
  summary:
    "Defining, specifying and shipping this site with Next.js, TypeScript and Claude Code through a spec-and-tickets workflow.",
  order: 4,
  problem: [
    "Recruiters and hiring managers need to see how a product person works, but most of my work is internal and cannot be shown directly.",
  ],
  contribution: [
    "I defined the content, the structure and the requirements for the site.",
    "I built it with Next.js, TypeScript and Claude Code, using a spec-and-tickets workflow: a written spec, broken into small tickets, each implemented and tested in turn.",
  ],
  methodsAndTools: [
    "Next.js App Router",
    "TypeScript",
    "Vitest",
    "Playwright",
    "GitHub Actions",
    "Vercel",
  ],
  outcome: [
    {
      tag: "qualitative",
      text: "A static, tested and accessible site that shows how I work.",
    },
  ],
  diagram: "portfolio-build",
  seo: {
    title: "Designing and shipping this portfolio",
    description:
      "Case Study: how Behrad Rahmani defined and shipped this portfolio with Next.js, TypeScript and Claude Code using a spec-and-tickets workflow.",
  },
  links: {
    liveSite: siteConfig.siteUrl,
    sourceCode: siteConfig.repoUrl,
  },
} as const satisfies CaseStudy;
