import { notFound } from "next/navigation";
import { shareImage, shareImageSize } from "@/components/ShareImage";
import { getCaseStudies, getCaseStudy, getProfile } from "@/content";

export const alt = `Case Study by ${getProfile().name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();
  return shareImage({
    eyebrow: `Case Study · ${getProfile().name}`,
    title: caseStudy.title,
    subtitle: caseStudy.summary,
  });
}
