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

/** A page's title followed by the site owner's name, e.g. "About · Name". */
export function pageTitle(title: string): string {
  return `${title} · ${getProfile().name}`;
}

/**
 * Metadata for an indexable page: title, description, canonical URL and
 * matching Open Graph / Twitter fields. The Open Graph image comes from the
 * nearest `opengraph-image` file, so it is not set here.
 *
 * A plain `title` gets the owner's name appended (see `pageTitle`); pass
 * `{ absolute }` for a page whose title already names him, like home.
 */
export function pageMetadata({
  title: ownTitle,
  description,
  path,
  type = "website",
}: {
  title: string | { absolute: string };
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const title =
    typeof ownTitle === "string" ? pageTitle(ownTitle) : ownTitle.absolute;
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
