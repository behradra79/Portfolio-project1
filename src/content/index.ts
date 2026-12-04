/**
 * The content module: the only way pages and components read portfolio
 * content. Authored data lives in `./data`; this file is its read-only
 * interface. Later additions (Case Studies, skill groups, timelines) belong
 * here as further getters.
 */
import { contact } from "./data/contact";
import { profile } from "./data/profile";
import type { Contact, ContactLinks, Profile } from "./types";
import type { CaseStudy } from "./case-study-types";
import { caseStudies } from "./data/case-studies";

export type {
  ContactLink,
  ContactLinks,
  EmailLink,
  Profile,
} from "./types";

export function getProfile(): Profile {
  return profile;
}

export function getContactLinks(): ContactLinks {
  return toContactLinks(contact);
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
