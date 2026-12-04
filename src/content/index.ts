/**
 * The content module: the only way pages and components read portfolio
 * content. Authored data lives in `./data`; this file is its read-only
 * interface. Later additions (Case Studies, skill groups, timelines) belong
 * here as further getters.
 */
import { contact, contactCharacter } from "./data/contact";
import { profile } from "./data/profile";
import type {
  Contact,
  ContactCharacter,
  ContactLinks,
  Profile,
} from "./types";

export type {
  ContactCharacter,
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

export function getContactCharacter(): ContactCharacter {
  return contactCharacter;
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
