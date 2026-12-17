import CTASection from "@/components/sections/CTASection";
import PageHero from "@/components/sections/PageHero";
import ProjectsGallery from "@/components/sections/ProjectsGallery";
import { SITE } from "@/lib/constants";
import { PROJECTS } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Réalisations",
  description: `Portfolio de réalisations ${SITE.name} : cuisines, dressings, meubles TV, bureaux et espaces commerciaux à ${SITE.location}.`,
  path: "/projects",
});

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { cat } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title={
          <>
            Nos <span className="text-accent">réalisations</span>
          </>
        }
        subtitle={`${PROJECTS.length} projets réalisés pour des particuliers et des professionnels. Cliquez sur une photo pour l'agrandir.`}
      />
      <ProjectsGallery showAll initialCategory={typeof cat === "string" ? cat : undefined} />
      <CTASection />
    </>
  );
}
