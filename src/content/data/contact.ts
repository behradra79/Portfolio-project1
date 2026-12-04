import type { Contact } from "../types";

export const contact = {
  email: "behrad.ra79@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/behradrahmani/",
  // To show the CV link: put the PDF in /public and set its path here,
  // e.g. "/behrad-rahmani-cv.pdf".
  cvPdfPath: null,
} as const satisfies Contact;
