"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { HERO_IMAGES, imageUrl } from "@/lib/images";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      {HERO_IMAGES.map((image, imageIndex) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            imageIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={imageUrl(image)}
            alt={`Réalisation Inov Concept ${imageIndex + 1}`}
            fill
            priority={imageIndex === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 py-32 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand-light">
          {SITE.tagline} · {SITE.location}
        </p>
        <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
          {SITE.heroHeadline}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
          Conception, décoration et ameublement sur mesure pour des intérieurs
          d&apos;exception. De la cuisine au bureau, nous transformons vos
          espaces avec élégance.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/contact" variant="primary" size="lg">
            Demander un devis
          </Button>
          <Button
            href="/projects"
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:border-brand-light hover:text-brand-light"
          >
            Voir nos réalisations
          </Button>
        </div>

        <div className="mt-16 flex gap-2">
          {HERO_IMAGES.map((_, imageIndex) => (
            <button
              key={imageIndex}
              type="button"
              aria-label={`Image ${imageIndex + 1}`}
              onClick={() => setIndex(imageIndex)}
              className={`h-1 rounded-full transition-all ${
                imageIndex === index
                  ? "w-10 bg-brand-light"
                  : "w-6 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
