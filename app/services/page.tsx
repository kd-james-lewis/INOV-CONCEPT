import Image from "next/image";
import Link from "next/link";
import CTASection from "@/components/sections/CTASection";
import PageHero from "@/components/sections/PageHero";
import ProcessSection from "@/components/sections/ProcessSection";
import Button from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { SERVICES, SITE } from "@/lib/constants";
import { imageUrl, projectCount } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Services",
  description: `Services de décoration et ameublement sur mesure par ${SITE.name} : cuisines, dressings, meubles TV, bureaux, réceptions, portes et plafonds.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Nos <span className="text-accent">services</span>
          </>
        }
        subtitle="Des solutions complètes pour sublimer vos espaces de vie et de travail — conçues, fabriquées et posées par nos équipes."
      >
        <ul
          className="animate-rise mt-10 flex flex-wrap gap-2"
          style={{ "--rise-delay": "320ms" } as React.CSSProperties}
        >
          {SERVICES.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/75 transition hover:border-white hover:bg-white hover:text-ink"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:space-y-32 sm:px-8">
          {SERVICES.map((service, i) => {
            const count = projectCount(service.category);
            const flip = i % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  data-reveal
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-7",
                    flip && "lg:order-2",
                  )}
                >
                  <Image
                    src={imageUrl(service.image)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-paper px-4 py-2 font-display text-sm font-bold text-ink">
                    0{i + 1} / 0{SERVICES.length}
                  </span>
                </div>

                <div data-reveal className="lg:col-span-5">
                  <h2 className="display text-4xl sm:text-5xl">{service.title}</h2>
                  <p className="mt-5 text-base leading-relaxed text-ink/65 sm:text-lg">
                    {service.description}
                  </p>
                  <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 py-3.5 text-sm font-semibold">
                        <Check className="h-4 w-4 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Button href={`/contact?service=${service.id}`} variant="dark">
                      Demander un devis
                    </Button>
                    {count > 0 && (
                      <Link
                        href={`/projects?cat=${encodeURIComponent(service.category)}`}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition hover:decoration-accent"
                      >
                        Voir {count} réalisation{count > 1 ? "s" : ""}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ProcessSection index="" />
      <div className="bg-paper pt-3 sm:pt-4">
        <CTASection />
      </div>
    </>
  );
}
