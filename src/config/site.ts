/**
 * Site configuration: the single place the production site URL and the
 * source repository URL live. Nothing else may hard-code them.
 *
 * TODO(ticket 11): both values are placeholders. Replace them with the real
 * Vercel/custom-domain URL and the public GitHub repo URL when deploying.
 */
export const siteConfig = {
  /** Production URL of this site, without a trailing slash. PLACEHOLDER. */
  siteUrl: "https://behradrahmani.vercel.app",
  /** Public source repository of this site. PLACEHOLDER. */
  repoUrl: "https://github.com/behradrahmani/portfolio",
} as const;
