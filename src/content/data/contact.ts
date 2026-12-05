import type { Contact, ContactCharacter } from "../types";

export const contact = {
  email: "behrad.ra79@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/behrad-rahmani/",
  // The CV PDF lives in /public. Set to null to hide the CV link.
  cvPdfPath: "/behrad-rahmani-cv.pdf",
} as const satisfies Contact;

export const contactCharacter = {
  bubble: "Hey! Hiring a Product Owner for streaming? Let's talk.",
} as const satisfies ContactCharacter;
