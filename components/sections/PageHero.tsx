import Image from "next/image";
import { imageUrl } from "@/lib/images";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[45vh] items-end overflow-hidden">
      <Image
        src={imageUrl(image)}
        alt={title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-light">
          Inov Concept
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
