/**
 * The content module: the only way pages and components read portfolio
 * content. Authored data lives in `./data`; this file is its read-only
 * interface. Later additions (Case Studies, skill groups, timelines) belong
 * here as further getters.
 */
import { contact, contactCharacter } from "./data/contact";
import { profile } from "./data/profile";
import { education, work } from "./data/timelines";
import type {
  Contact,
  ContactCharacter,
  ContactLinks,
  Profile,
  TimelineEntry,
  TimelineEntrySource,
} from "./types";
import type { CaseStudy } from "./case-study-types";
import { caseStudies } from "./data/case-studies";

export type {
  About,
  ContactCharacter,
  ContactLink,
  ContactLinks,
  EmailLink,
  Profile,
  TimelineEntry,
} from "./types";

export function getProfile(): Profile {
  return profile;
}

export function getContactLinks(): ContactLinks {
  return toContactLinks(contact);
}

export function getContactCharacter(): ContactCharacter {
  return contactCharacter;
}

/** Work history, newest first, years only. */
export function getWorkTimeline(): readonly TimelineEntry[] {
  return toTimeline(work);
}

/** Education, newest first, years only. */
export function getEducationTimeline(): readonly TimelineEntry[] {
  return toTimeline(education);
}

function toTimeline(
  source: readonly TimelineEntrySource[],
): readonly TimelineEntry[] {
  const endYear = (e: TimelineEntrySource) =>
    e.end === "present" ? Infinity : (e.end ?? e.start);
  return [...source]
    .sort((a, b) => b.start - a.start || endYear(b) - endYear(a))
    .map(({ organisation, role, start, end }) => ({
      organisation,
      role,
      years: end === undefined ? `${start}` : `${start}–${end}`,
    }));
}

function toContactLinks(source: Contact): ContactLinks {
  const links: ContactLinks = {
    email: {
      label: "Email",
      address: source.email,
      href: `mailto:${source.email}`,
    },
    linkedIn: { label: "LinkedIn", href: source.linkedInUrl },
  };
  return source.cvPdfPath
    ? { ...links, cv: { label: "CV (PDF)", href: source.cvPdfPath } }
    : links;
}

// --- Case Studies -----------------------------------------------------------

export type {
  CaseStudy,
  CaseStudyDiagramId,
  CaseStudyLinks,
  OutcomeStatement,
  OutcomeTag,
} from "./case-study-types";

/** All Case Studies in display order. */
export function getCaseStudies(): readonly CaseStudy[] {
  return [...caseStudies].sort((a, b) => a.order - b.order);
}

/** The Case Study with this slug, or undefined if there is none. */
export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

/**
 * The Case Study after this one in display order; the last wraps to the
 * first. Undefined for an unknown slug.
 */
export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const ordered = getCaseStudies();
  const index = ordered.findIndex((caseStudy) => caseStudy.slug === slug);
  if (index === -1) return undefined;
  return ordered[(index + 1) % ordered.length];
}

// Skill groups (ticket 04)
import { skillGroups } from "./data/skills";
import type { SkillGroup } from "./types";
export type { SkillGroup, SkillItem, SkillLogo } from "./types";

/** The résumé's five skill groups, in display order. */
export function getSkillGroups(): readonly SkillGroup[] {
  return skillGroups;
}
