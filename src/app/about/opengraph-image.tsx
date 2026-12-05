import { shareImage, shareImageSize } from "@/components/ShareImage";
import { getProfile } from "@/content";

const profile = getProfile();

export const alt = `About ${profile.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    eyebrow: `About · ${profile.name}`,
    title: "From industrial engineering to streaming product",
    subtitle: profile.title,
  });
}
