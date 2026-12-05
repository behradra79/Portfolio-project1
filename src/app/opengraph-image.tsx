import { shareImage, shareImageSize } from "@/components/ShareImage";
import { getProfile } from "@/content";

const profile = getProfile();

export const alt = `${profile.name} · ${profile.title}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    eyebrow: "Portfolio",
    title: profile.name,
    subtitle: profile.title,
  });
}
