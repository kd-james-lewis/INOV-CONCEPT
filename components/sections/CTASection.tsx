import Button from "@/components/ui/Button";
import { CONTACT, SITE } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export default function CTASection() {
  return (
    <section className="bg-foreground py-20 text-white sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-light">
          Prêt à transformer votre espace ?
        </p>
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl">
          Obtenez un devis personnalisé gratuit
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-300">
          Contactez {SITE.name} dès aujourd&apos;hui. Notre équipe à{" "}
          {SITE.location} vous accompagne de la conception à la livraison.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/contact" variant="primary" size="lg">
            Formulaire de contact
          </Button>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-8 py-4 text-base font-medium text-white transition hover:border-brand-light hover:text-brand-light"
          >
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
