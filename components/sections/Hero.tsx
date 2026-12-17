"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { ChevronLeft, ChevronRight, WhatsApp } from "@/components/ui/Icons";
import { trackWhatsAppClick } from "@/lib/analytics";
import { CITIES, SERVICES } from "@/lib/constants";
import { HERO_SLIDES, PROJECTS, imageUrl } from "@/lib/images";
import { cn, getWhatsAppUrl } from "@/lib/utils";

const SLIDE_MS = 6000;

const lines = [
  { text: "Des intérieurs", className: "" },
  { text: "d'exception,", className: "text-accent" },
  { text: "pensés pour vous.", className: "" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => (i + dir + HERO_SLIDES.length) % HERO_SLIDES.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, paused, go]);

  const slide = HERO_SLIDES[index];

  return (
    <section className="grain relative overflow-hidden bg-ink text-white">
      {/* Soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-accent/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p
            className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs font-medium text-white/70"
            style={{ "--rise-delay": "0ms" } as React.CSSProperties}
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="max-sm:hidden">Déco & Ameublement sur mesure · </span>
            {CITIES.join(" · ")}
          </p>

          <h1 className="display mt-8 text-[12.5vw] sm:text-7xl lg:text-[4.75rem] xl:text-[6.25rem]">
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.08em]">
                <span
                  className={cn("animate-rise block", line.className)}
                  style={{ "--rise-delay": `${120 + i * 110}ms` } as React.CSSProperties}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="animate-rise mt-8 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
            style={{ "--rise-delay": "500ms" } as React.CSSProperties}
          >
            Conception, fabrication et pose de mobilier sur mesure. Cuisines,
            dressings, meubles TV, bureaux et réceptions — nous transformons vos
            espaces avec caractère.
          </p>

          <div
            className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ "--rise-delay": "620ms" } as React.CSSProperties}
          >
            <Button href="/contact" size="lg">
              Demander un devis gratuit
            </Button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("hero")}
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/20 px-7 text-[15px] font-semibold text-white transition-colors hover:border-[#25D366] hover:bg-[#25D366]"
            >
              <WhatsApp className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Slideshow */}
        <div
          className="animate-rise lg:col-span-5"
          style={{ "--rise-delay": "300ms" } as React.CSSProperties}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-ink-3 lg:max-w-none">
            {HERO_SLIDES.map((s, i) => (
              <div
                key={s.image}
                aria-hidden={i !== index}
                className={cn(
                  "absolute inset-0 transition-opacity duration-1000",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={imageUrl(s.image)}
                  alt={s.title}
                  fill
                  preload={i === 0}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className={cn("object-cover", i === index && "animate-kenburns")}
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0" />

            {/* Caption */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
                    {slide.category}
                  </p>
                  <p className="mt-1.5 truncate font-display text-lg font-semibold leading-tight">
                    {slide.title}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Image précédente"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white hover:text-ink"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Image suivante"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white hover:text-ink"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-5 flex gap-1.5">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Afficher l'image ${i + 1}`}
                    className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                  >
                    {i < index && <span className="absolute inset-0 bg-white" />}
                    {i === index && (
                      <span
                        key={`${index}-${paused}`}
                        className="animate-progress absolute inset-0 bg-white"
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute left-4 top-4 rounded-2xl bg-paper px-4 py-3 text-ink shadow-xl sm:left-5 sm:top-5">
              <p className="font-display text-2xl font-bold leading-none">100%</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                Sur mesure
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative border-t border-white/10">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {[
            { value: `${PROJECTS.length}+`, label: "Réalisations" },
            { value: `${SERVICES.length}`, label: "Expertises" },
            { value: `${CITIES.length}`, label: "Villes au Cameroun" },
            { value: "24h", label: "Délai de réponse" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col-reverse py-7 sm:py-9",
                i % 2 === 1 && "border-l border-white/10 pl-5 sm:pl-8",
                i >= 2 && "border-t border-white/10 lg:border-t-0",
                i === 2 && "lg:border-l lg:pl-8",
                i > 0 && "lg:pl-8",
              )}
            >
              <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {stat.label}
              </dt>
              <dd className="display text-4xl sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
