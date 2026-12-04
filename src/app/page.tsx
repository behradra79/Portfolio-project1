import { AboutTeaser } from "@/components/AboutTeaser";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <AboutTeaser />
      <ContactSection />
    </>
  );
}
