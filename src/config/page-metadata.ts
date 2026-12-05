import type { Metadata } from "next";
import { getProfile } from "@/content";
import { siteConfig } from "./site";

/**
 * Absolute URL on this site for a root-relative path. Every absolute URL
 * (canonical, Open Graph, sitemap, robots, JSON-LD) goes through here so
 * that `siteConfig.siteUrl` is the only place the domain lives.
 */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${path}`;
}

/**
 * Metadata for an indexable page: title, description, canonical URL and
 * matching Open Graph / Twitter fields. The Open Graph image comes from the
 * nearest `opengraph-image` file, so it is not set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: getProfile().name,
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
