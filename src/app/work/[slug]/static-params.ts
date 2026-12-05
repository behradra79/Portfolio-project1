import { getCaseStudies } from "@/content";

/** Route params of `/work/[slug]`, shared by the page and its share image. */
export type CaseStudyParams = { slug: string };

/** One static page (and share image) per Case Study. */
export function generateStaticParams(): CaseStudyParams[] {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}
