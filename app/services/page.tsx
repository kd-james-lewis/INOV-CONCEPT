import PageHero from "@/components/sections/PageHero";
import ServicesSection from "@/components/sections/ServicesSection";
import { SITE } from "@/lib/constants";
import { HERO_IMAGES } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description: `Services de décoration et ameublement sur mesure par ${SITE.name} : cuisines, dressings, meubles TV, bureaux, réceptions et plafonds.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Nos services"
        subtitle="Des solutions complètes pour sublimer vos espaces de vie et de travail."
        image={HERO_IMAGES[2]}
      />
      <ServicesSection showAll />
    </>
  );
}
