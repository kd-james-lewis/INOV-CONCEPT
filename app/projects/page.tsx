import PageHero from "@/components/sections/PageHero";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import CTASection from "@/components/sections/CTASection";
import { SITE } from "@/lib/constants";
import { HERO_IMAGES } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Réalisations",
  description: `Portfolio de réalisations ${SITE.name} : cuisines, dressings, salons, bureaux et espaces commerciaux à ${SITE.location}.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Nos réalisations"
        subtitle="Parcourez nos projets récents et laissez-vous inspirer pour votre prochain aménagement."
        image={HERO_IMAGES[1]}
      />
      <ProjectsGallery showAll />
      <CTASection />
    </>
  );
}
