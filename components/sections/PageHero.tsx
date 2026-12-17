import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/Icons";
import { imageUrl } from "@/lib/images";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  image?: string;
  children?: React.ReactNode;
}

export default function PageHero({ eyebrow, title, subtitle, image, children }: PageHeroProps) {
  return (
    <section className="grain relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:grid-cols-12 lg:items-end">
        <div className={image ? "lg:col-span-8" : "lg:col-span-12"}>
          <nav aria-label="Fil d'Ariane" className="animate-rise">
            <ol className="flex items-center gap-2 text-xs font-medium text-white/50">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" />
              </li>
              <li aria-current="page" className="text-accent">
                {eyebrow}
              </li>
            </ol>
          </nav>
          <h1
            className="animate-rise display mt-6 text-[12vw] sm:text-7xl lg:text-8xl"
            style={{ "--rise-delay": "100ms" } as React.CSSProperties}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="animate-rise mt-8 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
              style={{ "--rise-delay": "220ms" } as React.CSSProperties}
            >
              {subtitle}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div
            className="animate-rise relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-4 lg:block"
            style={{ "--rise-delay": "200ms" } as React.CSSProperties}
          >
            <Image
              src={imageUrl(image)}
              alt=""
              fill
              preload
              className="animate-kenburns object-cover"
              sizes="33vw"
            />
          </div>
        )}
      </div>
    </section>
  );
}
