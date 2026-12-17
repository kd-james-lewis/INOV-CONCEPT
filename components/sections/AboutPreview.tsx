import Image from "next/image";
import Button from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { imageUrl } from "@/lib/images";

const points = [
  "Conception sur mesure adaptée à votre budget et vos contraintes",
  "Matériaux de qualité et finitions soignées",
  "Accompagnement complet, du devis à l'installation",
];

export default function AboutPreview() {
  return (
    <section className="overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p
          data-reveal
          className="mb-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ink/55"
        >
          <span className="text-accent">01</span>
          <span className="h-px w-8 bg-ink/25" />À propos
        </p>

        <p
          data-reveal
          className="display max-w-5xl text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-[4rem]"
        >
          Nous concevons, fabriquons et installons des intérieurs{" "}
          <span className="text-accent">qui vous ressemblent</span> — du salon
          au bureau, <span className="text-ink/35">au millimètre près.</span>
        </p>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src={imageUrl("IMG-20260622-WA0107.jpg")}
                alt="Meuble TV marbre rétroéclairé avec bibliothèque"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="absolute -bottom-8 right-6 hidden w-44 overflow-hidden rounded-3xl border-[6px] border-paper shadow-2xl sm:block lg:-right-10 lg:w-56">
              <div className="relative aspect-square">
                <Image
                  src={imageUrl("IMG-20260622-WA0108.jpg")}
                  alt="Armoire dressing intégrée en bois"
                  fill
                  className="object-cover"
                  sizes="224px"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5 lg:pl-8">
            <ul className="space-y-0 divide-y divide-ink/10 border-y border-ink/10">
              {points.map((point, i) => (
                <li
                  key={point}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                  className="flex items-start gap-4 py-5"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-base font-medium leading-snug text-ink/80">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10">
              <Button href="/about" variant="ghost-dark">
                Découvrir notre histoire
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
