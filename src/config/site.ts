/**
 * Site configuration: the single place the production site URL and the
 * source repository URL live. Nothing else may hard-code them.
 */
export const siteConfig = {
  /** Production URL of this site, without a trailing slash. */
  siteUrl: "https://portfolio-project1-rouge.vercel.app",
  /** Public source repository of this site. */
  repoUrl: "https://github.com/behradra79/Portfolio-project1",
} as const;
