import type { TimelineEntrySource } from "../types";

// Years only. Order here doesn't matter: the content module sorts newest first.

export const work = [
  {
    organisation: "UniqCast",
    role: "Associate Product Manager",
    start: 2026,
    end: "present",
  },
  {
    organisation: "UniqCast",
    role: "Associate Researcher",
    start: 2024,
    end: 2026,
  },
  { organisation: "UniqCast", role: "Product Manager Intern", start: 2024 },
  {
    organisation: "Namava",
    role: "Product Manager Intern",
    start: 2023,
    end: 2024,
  },
  { organisation: "SnappTrip", role: "Data Analyst", start: 2021 },
] as const satisfies readonly TimelineEntrySource[];

export const education = [
  {
    organisation: "Tarbiat Modares University",
    role: "Master's, Data Analysis and System Modeling",
    start: 2024,
    end: "present",
  },
  {
    organisation: "Amirkabir University of Technology",
    role: "BSc Industrial Engineering",
    start: 2018,
    end: 2023,
  },
] as const satisfies readonly TimelineEntrySource[];
