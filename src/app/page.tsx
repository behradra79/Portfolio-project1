import type { Metadata } from "next";
import { AboutTeaser } from "@/components/AboutTeaser";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { SelectedWork } from "@/components/SelectedWork";
import { SkillsSection } from "@/components/SkillsSection";
import { Starfield } from "@/components/Starfield";
import { pageMetadata } from "@/config/page-metadata";
import { getProfile } from "@/content";

const profile = getProfile();

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${profile.name} · ${profile.title}` },
  description: profile.pitch,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Starfield intensity="full" />
      <Hero />
      <SelectedWork />
      <SkillsSection />
      <AboutTeaser />
      <ContactSection />
    </>
  );
}
