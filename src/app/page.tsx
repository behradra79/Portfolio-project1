import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Selected work goes here (ticket 02). */}
      <SkillsSection />
      <ContactSection />
    </>
  );
}
