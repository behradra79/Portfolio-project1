import { ImageResponse } from "next/og";

/** Open Graph image size, shared by every `opengraph-image` route. */
export const shareImageSize = { width: 1200, height: 630 } as const;

// Fixed star positions so every build renders the same image.
const STARS: readonly [x: number, y: number, r: number, o: number][] = [
  [72, 64, 2, 0.8], [188, 142, 1, 0.5], [301, 48, 2, 0.6], [412, 110, 1, 0.4],
  [530, 36, 1, 0.7], [646, 92, 2, 0.5], [760, 58, 1, 0.6], [874, 128, 2, 0.8],
  [990, 44, 1, 0.5], [1108, 96, 2, 0.7], [1150, 210, 1, 0.4], [1040, 260, 2, 0.6],
  [1120, 380, 1, 0.5], [1010, 470, 2, 0.7], [1140, 560, 1, 0.6], [930, 590, 1, 0.4],
  [820, 540, 2, 0.5], [60, 560, 1, 0.6], [140, 600, 2, 0.5], [36, 300, 1, 0.4],
  [960, 330, 1, 0.5], [870, 420, 1, 0.6], [700, 600, 1, 0.4], [1080, 160, 1, 0.6],
];

/**
 * Space-style share image: dark sky, a scatter of stars and the page's
 * heading. Uses the default `next/og` font so generation never fetches
 * anything remote.
 */
export function shareImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          background:
            "radial-gradient(circle at 80% 20%, #1f2a5c 0%, #0b1026 45%, #05060f 100%)",
          color: "#f4f5fb",
          position: "relative",
        }}
      >
        {STARS.map(([x, y, r, o]) => (
          <div
            key={`${x}-${y}`}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: r,
              background: "#ffffff",
              opacity: o,
            }}
          />
        ))}
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9fb4ff",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#c3c8de",
            maxWidth: 960,
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { ...shareImageSize },
  );
}
