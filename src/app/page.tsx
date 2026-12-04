import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Starfield } from "@/components/Starfield";

export default function HomePage() {
  return (
    <>
      <Starfield intensity="full" />
      <Hero />
      <ContactSection />
    </>
  );
}
