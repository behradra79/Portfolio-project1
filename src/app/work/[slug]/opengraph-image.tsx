import { notFound } from "next/navigation";
import { shareImage, shareImageSize } from "@/components/ShareImage";
import { getCaseStudy, getProfile } from "@/content";
import type { CaseStudyParams } from "./static-params";

export { generateStaticParams } from "./static-params";

export const alt = `Case Study by ${getProfile().name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<CaseStudyParams>;
}) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();
  return shareImage({
    eyebrow: `Case Study · ${getProfile().name}`,
    title: caseStudy.title,
    subtitle: caseStudy.summary,
  });
}
