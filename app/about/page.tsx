import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/lib/constants";
import { ABOUT_IMAGES, imageUrl } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "À propos",
  description: `Découvrez ${SITE.name}, spécialiste en décoration et ameublement sur mesure à ${SITE.location}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Notre histoire & notre vision"
        subtitle={`${SITE.slogan} Depuis Douala, nous créons des espaces qui reflètent votre personnalité.`}
        image={ABOUT_IMAGES[2]}
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
              Qui sommes-nous ?
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                <strong className="text-foreground">{SITE.legalName}</strong> est
                une entreprise camerounaise spécialisée en décoration intérieure,
                ameublement sur mesure et aménagement d&apos;espaces
                résidentiels et commerciaux.
              </p>
              <p>
                Basés à {SITE.location}, nous accompagnons particuliers,
                entreprises et professionnels dans la conception et la réalisation
                de projets uniques — des cuisines américaines aux espaces de
                réception, en passant par les dressings et plafonds design.
              </p>
              <p>
                Notre approche allie écoute, créativité et rigueur technique pour
                livrer des intérieurs durables, fonctionnels et esthétiques.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {ABOUT_IMAGES.slice(3, 7).map((image) => (
              <div
                key={image}
                className="relative aspect-square overflow-hidden rounded-sm"
              >
                <Image
                  src={imageUrl(image)}
                  alt="Réalisation Inov Concept"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-foreground sm:text-4xl">
            Nos valeurs
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Excellence",
                text: "Des finitions impeccables et des matériaux sélectionnés avec soin.",
              },
              {
                title: "Sur mesure",
                text: "Chaque projet est unique, conçu selon vos besoins et votre budget.",
              },
              {
                title: "Confiance",
                text: "Un accompagnement transparent, de la première consultation à la livraison.",
              },
            ].map((value) => (
              <article
                key={value.title}
                className="rounded-sm border border-border bg-background p-8 text-center"
              >
                <h3 className="font-serif text-xl text-brand">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
