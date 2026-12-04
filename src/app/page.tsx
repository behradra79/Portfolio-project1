import { AboutTeaser } from "@/components/AboutTeaser";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Starfield } from "@/components/Starfield";

export default function HomePage() {
  return (
    <>
      <Starfield intensity="full" />
      <Hero />
      <SelectedWork />
      <AboutTeaser />
      <ContactSection />
    </>
  );
}
