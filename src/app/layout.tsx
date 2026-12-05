import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import { getProfile } from "@/content";
import "./globals.css";

// Self-hosted so builds never depend on reaching Google Fonts (SIL OFL, see ./fonts).
const poppins = localFont({
  variable: "--font-poppins",
  src: [
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
});

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

const profile = getProfile();

export const metadata: Metadata = {
  // Resolves relative metadata URLs (e.g. Open Graph images) against the
  // single site-URL setting.
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${profile.name} · ${profile.title}`,
  description: profile.pitch,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {/* tabIndex lets the skip link move focus here, not just scroll. */}
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        {/* Cookie-free page analytics; needs no consent banner. Its script is
            only served on Vercel (VERCEL is set in Vercel builds), so elsewhere
            it would 404 and log a console error. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
