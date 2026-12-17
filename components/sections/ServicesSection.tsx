"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { imageUrl } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Home page: an interactive index of services; hovering a row swaps the photo. */
export default function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="grain bg-ink py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            index="02"
            eyebrow="Nos services"
            title={
              <>
                Des solutions <span className="text-outline">sur mesure</span>
                <br />
                pour chaque espace
              </>
            }
          />
          <div data-reveal className="shrink-0">
            <Button href="/services" variant="ghost-light">
              Tous les services
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="border-t border-white/10 lg:col-span-7">
            {SERVICES.map((service, i) => (
              <li key={service.id} data-reveal className="border-b border-white/10">
                <Link
                  href={`/services#${service.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-3 py-5 sm:gap-8 sm:py-7"
                >
                  <span
                    className={cn(
                      "w-6 shrink-0 font-display text-sm font-semibold transition-colors sm:w-8",
                      active === i ? "text-accent" : "text-white/35",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl lg:hidden">
                    <Image
                      src={imageUrl(service.image)}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "display block text-2xl transition-all duration-500 ease-out-expo sm:text-4xl",
                        active === i ? "text-white lg:translate-x-2" : "text-white/55",
                      )}
                    >
                      {service.title}
                    </span>
                    <span className="mt-2 hidden text-sm text-white/50 sm:block">
                      {service.description}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo sm:h-11 sm:w-11",
                      active === i
                        ? "rotate-45 border-white bg-white text-ink"
                        : "border-white/15 text-white/50",
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-3">
              {SERVICES.map((service, i) => (
                <div
                  key={service.id}
                  className={cn(
                    "absolute inset-0 transition-all duration-700 ease-out-expo",
                    active === i ? "scale-100 opacity-100" : "scale-105 opacity-0",
                  )}
                >
                  <Image
                    src={imageUrl(service.image)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-6">
                {SERVICES[active].features.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
