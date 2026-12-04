/**
 * Content types. Authored data in `./data` must satisfy these; pages and
 * components only ever see the read-only shapes returned by `@/content`.
 */

export type Profile = {
  readonly name: string;
  /** Current title, e.g. "Associate Product Manager · OTT & IPTV". */
  readonly title: string;
  /** One-sentence pitch shown in the hero. */
  readonly pitch: string;
  /** Location line, e.g. "Based in Tehran · works with a team in Zagreb". */
  readonly location: string;
  /** About text: home teaser plus the About page's sections. */
  readonly about: About;
};

/** About text, written in the first person. Each list is paragraphs. */
export type About = {
  /** One or two sentences for the home page About teaser. */
  readonly teaser: string;
  readonly introduction: readonly string[];
  readonly learningJourney: readonly string[];
  readonly interests: readonly string[];
};

/**
 * One authored timeline entry. Years only: `end` is omitted for a
 * single-year entry, or "present" for an ongoing one.
 */
export type TimelineEntrySource = {
  readonly organisation: string;
  readonly role: string;
  readonly start: number;
  readonly end?: number | "present";
};

/** A timeline entry as rendered, with its years formatted, e.g. "2024–2026". */
export type TimelineEntry = {
  readonly organisation: string;
  readonly role: string;
  readonly years: string;
};

/**
 * Authored contact details. There is deliberately no phone field.
 * Set `cvPdfPath` (a path under /public, e.g. "/behrad-rahmani-cv.pdf")
 * to make the CV link appear; leave it null to hide it.
 */
export type Contact = {
  readonly email: string;
  readonly linkedInUrl: string;
  readonly cvPdfPath: string | null;
};

export type ContactLink = {
  readonly label: string;
  readonly href: string;
};

export type EmailLink = ContactLink & { readonly address: string };

/** Contact links as rendered: email primary, LinkedIn secondary, CV optional. */
export type ContactLinks = {
  readonly email: EmailLink;
  readonly linkedIn: ContactLink;
  readonly cv?: ContactLink;
};

/**
 * Logo identifiers: simple-icons slugs for the tools that have a free,
 * monochrome logo (see docs/research/skill-logos.md). Tools outside this
 * list render as text-only chips.
 */
export type SkillLogo = "jira" | "confluence" | "figma" | "python" | "claude";

export type SkillItem = {
  /** Concise label from the résumé. No ratings. */
  readonly label: string;
  /** Only Tools items carry a logo, and only where a free one exists. */
  readonly logo?: SkillLogo;
};

export type SkillGroup = {
  readonly title: string;
  readonly items: readonly SkillItem[];
};

/** The walking character in the Contact section. */
export type ContactCharacter = {
  /** Speech bubble line shown once he stops. Rendered as real text. */
  readonly bubble: string;
};
