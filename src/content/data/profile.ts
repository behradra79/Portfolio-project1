import type { Profile } from "../types";

export const profile = {
  name: "Behrad Rahmani",
  title: "Associate Product Manager · OTT & IPTV",
  pitch:
    "3+ years turning streaming usage data, UX research and customer feedback into clear requirements and backlog priorities for Smart TV, web and mobile apps.",
  location: "Based in Tehran · works with a team in Zagreb",
  about: {
    teaser:
      "I came to product through industrial engineering and data analysis. Today I'm an Associate Product Manager at UniqCast, working on streaming products for Smart TV, web and mobile.",
    introduction: [
      "I'm an Associate Product Manager at UniqCast, based in Tehran and working with a team in Zagreb. I run weekly and sprint planning, prioritise the backlog, and write user stories and requirements in Jira and Confluence.",
      "I review designs in Figma and coordinate frontend and backend work so features ship as intended. I also build dashboards, do market and competitor research, and look after the Operator Guides, including an AI-assisted documentation workflow.",
    ],
    learningJourney: [
      "I studied Industrial Engineering at Amirkabir University of Technology (Tehran Polytechnic). My first role was a data analyst internship at SnappTrip in 2021, where I managed large Excel datasets, organised and checked hotel data, and analysed customer data.",
      "At Namava I joined as a Product Manager Intern. I reviewed streaming features across mobile, web and TV, documented expected behaviour and requirements, and analysed campaign performance in Excel.",
      "At UniqCast I grew from Product Manager Intern to Associate Researcher and then Associate Product Manager. Alongside work, I'm studying for a master's in Data Analysis and System Modeling at Tarbiat Modares University.",
    ],
    interests: [
      "I'm interested in how data and research shape product decisions, in streaming products that work well across platforms, and in using AI responsibly in product work.",
    ],
  },
} as const satisfies Profile;
