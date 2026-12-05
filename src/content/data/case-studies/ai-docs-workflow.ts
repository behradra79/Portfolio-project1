import type { CaseStudy } from "../../case-study-types";

export const aiDocsWorkflow = {
  slug: "ai-assisted-operator-guides",
  title: "An AI-assisted, human-reviewed workflow for product documentation",
  summary:
    "A reusable workflow that pairs AI-assisted drafting with human review to produce Operator Guides for new features.",
  order: 3,
  problem: [
    "Each new feature needs an Operator Guide that helps Operators configure and use it.",
    "Drafting each guide by hand took an estimated 3–4 hours.",
  ],
  contribution: [
    "I write the Operator Guides for new features.",
    "I built a reusable workflow that combines AI-assisted drafting, using generative AI tools such as ChatGPT and Claude, with human review.",
    "The AI tools produce a draft, and I review every AI draft myself before the guide is used, which takes an estimated 30 minutes per guide.",
  ],
  methodsAndTools: [
    "Generative AI tools such as ChatGPT and Claude for drafting",
    "A reusable drafting workflow",
    "Human review of every guide",
  ],
  outcome: [
    {
      tag: "estimate",
      text: "About 90 minutes per Operator Guide, including 30 minutes of human review.",
    },
    {
      tag: "estimate",
      text: "Compared with about 3–4 hours to draft a guide manually.",
    },
  ],
  diagram: "ai-docs-workflow",
  seo: {
    title: "AI-assisted, human-reviewed Operator Guides",
    description:
      "Case Study: how Behrad Rahmani built a reusable workflow that pairs AI-assisted drafting with human review to write Operator Guides for new features.",
  },
} as const satisfies CaseStudy;
