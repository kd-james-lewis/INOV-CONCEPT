import Image from "next/image";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";
import { ABOUT_IMAGES, imageUrl } from "@/lib/images";

export default function AboutPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={imageUrl(ABOUT_IMAGES[1])}
              alt={`Présentation ${SITE.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden w-48 overflow-hidden rounded-sm border-4 border-background shadow-xl sm:block lg:-right-8">
            <Image
              src={imageUrl(ABOUT_IMAGES[0])}
              alt={`Logo ${SITE.name}`}
              width={192}
              height={192}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="À propos"
            title="L'excellence au service de vos intérieurs"
            description={`${SITE.name} est votre partenaire de confiance en décoration et ameublement à ${SITE.location}. Nous allions savoir-faire artisanal et design contemporain.`}
            align="left"
          />
          <ul className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              Conception sur mesure adaptée à votre budget et vos contraintes
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              Matériaux de qualité et finitions soignées
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              Accompagnement complet du devis à l&apos;installation
            </li>
          </ul>
          <div className="mt-10">
            <Button href="/about" variant="outline">
              En savoir plus
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
