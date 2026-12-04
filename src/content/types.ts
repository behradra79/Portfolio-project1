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

/** The walking character in the Contact section. */
export type ContactCharacter = {
  /** Speech bubble line shown once he stops. Rendered as real text. */
  readonly bubble: string;
};
