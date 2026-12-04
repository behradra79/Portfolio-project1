import type { Profile } from "../types";

export const profile = {
  name: "Behrad Rahmani",
  title: "Associate Product Manager · OTT & IPTV",
  pitch:
    "I turn streaming usage data, UX research and Operator feedback into clear requirements and backlog priorities, and coordinate delivery across design and engineering.",
  location: "Based in Tehran · works with a team in Zagreb",
} as const satisfies Profile;
