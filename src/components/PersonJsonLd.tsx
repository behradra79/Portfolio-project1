import { absoluteUrl } from "@/config/page-metadata";
import { getContactLinks, getProfile } from "@/content";

/**
 * schema.org Person data for search engines. Public details only: name,
 * job title, site and LinkedIn; never a phone number or address.
 */
export function PersonJsonLd() {
  const profile = getProfile();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.pitch,
    url: absoluteUrl("/"),
    sameAs: [getContactLinks().linkedIn.href],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so content can never close the script tag.
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
