import AboutPreview from "@/components/sections/AboutPreview";
import CTASection from "@/components/sections/CTASection";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import ProcessSection from "@/components/sections/ProcessSection";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import ServicesSection from "@/components/sections/ServicesSection";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Accueil",
  description:
    "Inov Concept — décoration, ameublement et design d'intérieur sur mesure à Douala, Yaoundé et Bafoussam. Cuisines, dressings, meubles TV et espaces professionnels.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutPreview />
      <ServicesSection />
      <ProcessSection />
      <ProjectsGallery />
      <CTASection />
    </>
  );
}
