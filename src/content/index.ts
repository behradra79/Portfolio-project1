/**
 * The content module: the only way pages and components read portfolio
 * content. Authored data lives in `./data`; this file is its read-only
 * interface. Later additions (Case Studies, skill groups, timelines) belong
 * here as further getters.
 */
import { contact } from "./data/contact";
import { profile } from "./data/profile";
import type { Contact, ContactLinks, Profile } from "./types";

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

// Skill groups (ticket 04)
import { skillGroups } from "./data/skills";
import type { SkillGroup } from "./types";
export type { SkillGroup, SkillItem, SkillLogo } from "./types";

/** The résumé's five skill groups, in display order. */
export function getSkillGroups(): readonly SkillGroup[] {
  return skillGroups;
}
