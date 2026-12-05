import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/page-metadata";
import { caseStudyHref, getCaseStudies } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), priority: 1 },
    { url: absoluteUrl("/about"), priority: 0.8 },
    ...getCaseStudies().map(({ slug }) => ({
      url: absoluteUrl(caseStudyHref(slug)),
      priority: 0.8,
    })),
  ];
}
