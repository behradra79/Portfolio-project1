import type { Profile } from "../types";

export const profile = {
  name: "Behrad Rahmani",
  title: "Associate Product Manager · OTT & IPTV",
  pitch:
    "3+ years turning streaming usage data, UX research and customer feedback into clear requirements and backlog priorities for Smart TV, web and mobile apps.",
  location: "Based in Tehran · works with a team in Zagreb",
} as const satisfies Profile;
