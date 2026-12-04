/** The URL of a Case Study page. Matches the `src/app/work/[slug]` route. */
export function caseStudyHref(slug: string) {
  return `/work/${slug}` as const;
}
