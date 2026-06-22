import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { imageUrl } from "@/lib/images";

interface ServicesSectionProps {
  showAll?: boolean;
  limit?: number;
}

export default function ServicesSection({
  showAll = false,
  limit = 6,
}: ServicesSectionProps) {
  const services = showAll ? SERVICES : SERVICES.slice(0, limit);

  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nos services"
          title="Des solutions sur mesure pour chaque espace"
          description="De la cuisine américaine au mobilier de réception, nous concevons et réalisons des aménagements adaptés à vos besoins et à votre style de vie."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group overflow-hidden rounded-sm border border-border bg-background transition hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={imageUrl(service.image)}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.2em] text-brand transition hover:text-brand-dark"
            >
              Tous nos services →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
