import Image from "next/image";
import Button from "@/components/ui/Button";
import { Phone, WhatsApp } from "@/components/ui/Icons";
import { CONTACT } from "@/lib/constants";
import { imageUrl } from "@/lib/images";
import { getWhatsAppUrl } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="bg-paper px-3 pb-3 sm:px-4 sm:pb-4">
      <div
        data-reveal
        className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-ink text-white sm:rounded-[2.5rem]"
      >
        <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
          <Image
            src={imageUrl("IMG-20260622-WA0119.jpg")}
            alt=""
            fill
            className="object-cover"
            sizes="42vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/50 to-transparent" />
        </div>

        <div className="relative px-6 py-16 sm:px-12 sm:py-20 lg:w-[65%] lg:px-16 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Devis gratuit · Réponse sous 24h
          </p>
          <h2 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
            Prêt à transformer votre espace ?
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
            Envoyez-nous une photo de votre pièce et vos idées. Nous revenons
            vers vous avec une proposition et un devis personnalisé.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={getWhatsAppUrl()} external variant="primary" size="lg">
              <span className="inline-flex items-center gap-2.5">
                <WhatsApp className="h-5 w-5" /> WhatsApp
              </span>
            </Button>
            <Button href={`tel:+${CONTACT.phoneRaw}`} variant="ghost-light" size="lg" arrow={false}>
              <span className="inline-flex items-center gap-2.5">
                <Phone className="h-5 w-5" /> {CONTACT.phone}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
