import type { SkillGroup } from "../types";

export const skillGroups = [
  {
    title: "Product Management & Delivery",
    items: [
      { label: "Roadmap planning and backlog prioritization" },
      { label: "Weekly and sprint planning" },
      { label: "User stories and feature requirements" },
      { label: "Cross-platform testing across Smart TV, web, and mobile" },
    ],
  },
  {
    title: "Research & Product Analytics",
    items: [
      { label: "Market and competitor research" },
      { label: "UX research and user journey mapping" },
      { label: "Dashboard development and data visualization" },
      { label: "Watch-time analysis and error trend analysis" },
    ],
  },
  {
    title: "Communication & Documentation",
    items: [
      {
        label:
          "Cross-functional coordination across design, frontend and backend",
      },
      { label: "Planning meeting facilitation" },
      { label: "Operator Guides and product documentation" },
      { label: "Research reports and customer-facing feature explanations" },
    ],
  },
  {
    title: "AI & Workflow Automation",
    items: [
      { label: "Reusable generative AI workflows" },
      { label: "AI-assisted research and documentation" },
      { label: "Prompt writing and refinement" },
      { label: "AI output evaluation and human review" },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Jira", logo: "jira" },
      { label: "Confluence", logo: "confluence" },
      { label: "Figma", logo: "figma" },
      { label: "Canva" },
      { label: "Microsoft Excel" },
      { label: "Microsoft Power BI" },
      { label: "Google Workspace" },
      { label: "Clarity" },
      { label: "SQL" },
      { label: "Python", logo: "python" },
      { label: "ChatGPT" },
      { label: "Claude", logo: "claude" },
    ],
  },
] as const satisfies readonly SkillGroup[];
