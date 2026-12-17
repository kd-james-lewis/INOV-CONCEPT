import Image from "next/image";
import CTASection from "@/components/sections/CTASection";
import PageHero from "@/components/sections/PageHero";
import ProcessSection from "@/components/sections/ProcessSection";
import { MapPin } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { CITIES, SERVICES, SITE, VALUES } from "@/lib/constants";
import { PROJECTS, imageUrl } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "À propos",
  description: `Découvrez ${SITE.name}, spécialiste en décoration et ameublement sur mesure à ${SITE.location}.`,
  path: "/about",
});

const gallery = [
  "IMG-20260622-WA0113.jpg",
  "IMG-20260622-WA0122.jpg",
  "IMG-20260622-WA0108.jpg",
  "IMG-20260622-WA0118.jpg",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Notre histoire
            <br />& notre <span className="text-accent">vision</span>
          </>
        }
        subtitle={`${SITE.slogan} Nous créons des espaces qui reflètent votre personnalité.`}
        image="IMG-20260622-WA0105.jpg"
      />

      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="Qui sommes-nous"
              title={
                <>
                  Le sur mesure, <span className="text-accent">notre métier.</span>
                </>
              }
            />
            <div data-reveal className="mt-8 space-y-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              <p>
                <strong className="font-semibold text-ink">{SITE.legalName}</strong> est
                une entreprise camerounaise spécialisée en décoration intérieure,
                ameublement sur mesure et aménagement d&apos;espaces résidentiels et
                commerciaux.
              </p>
              <p>
                Présents à {CITIES.join(", ").replace(/, ([^,]*)$/, " et $1")}, nous
                accompagnons particuliers, entreprises et professionnels dans la
                conception et la réalisation de projets uniques — des cuisines
                américaines aux espaces de réception, en passant par les dressings et
                plafonds design.
              </p>
              <p>
                Notre approche allie écoute, créativité et rigueur technique pour
                livrer des intérieurs durables, fonctionnels et esthétiques.
              </p>
            </div>

            <dl data-reveal className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
              {[
                { v: `${PROJECTS.length}+`, l: "Réalisations" },
                { v: `${SERVICES.length}`, l: "Expertises" },
                { v: `${CITIES.length}`, l: "Villes" },
              ].map((s) => (
                <div key={s.l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">{s.l}</dt>
                  <dd className="display text-4xl sm:text-5xl">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            {gallery.map((image, i) => (
              <div
                key={image}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                className={`relative overflow-hidden rounded-[1.5rem] ${i % 2 === 1 ? "mt-10 aspect-[3/4]" : "aspect-[3/4]"}`}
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

      <section className="grain bg-ink py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            tone="dark"
            index="02"
            eyebrow="Nos valeurs"
            title={
              <>
                Ce qui nous <span className="text-outline">guide</span>
              </>
            }
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <article
                key={value.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-3 sm:p-10"
              >
                <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
                <h3 className="display mt-16 text-4xl transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                  {value.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">{value.text}</p>
              </article>
            ))}
          </div>

          <div data-reveal className="mt-16 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
              Où nous trouver
            </span>
            {CITIES.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium"
              >
                <MapPin className="h-4 w-4 text-accent" /> {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <div className="bg-paper pt-3 sm:pt-4">
        <CTASection />
      </div>
    </>
  );
}
