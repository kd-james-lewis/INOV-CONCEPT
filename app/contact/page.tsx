import ContactForm from "@/components/sections/ContactForm";
import PageHero from "@/components/sections/PageHero";
import { CONTACT, SITE } from "@/lib/constants";
import { HERO_IMAGES } from "@/lib/images";
import { createPageMetadata } from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contactez ${SITE.name} pour un devis gratuit. Téléphone, WhatsApp et formulaire en ligne.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contactez-nous"
        subtitle="Parlez-nous de votre projet. Notre équipe vous répond sous 24 heures."
        image={HERO_IMAGES[3]}
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl text-foreground">
              Parlons de votre projet
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Remplissez le formulaire : WhatsApp s&apos;ouvre avec votre
              demande, prête à envoyer. Vous pouvez aussi nous écrire
              directement.
            </p>

            <div className="mt-10 space-y-6">
              <ContactItem label="Téléphone / WhatsApp">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand transition hover:text-brand-dark"
                >
                  {CONTACT.phone}
                </a>
              </ContactItem>
              <ContactItem label="Email">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-brand transition hover:text-brand-dark"
                >
                  {CONTACT.email}
                </a>
              </ContactItem>
              <ContactItem label="Localisation">
                <span>{SITE.location}</span>
              </ContactItem>
              <ContactItem label="Site web">
                <span>{SITE.url.replace("https://", "")}</span>
              </ContactItem>
            </div>
          </div>

          <div className="rounded-sm border border-border bg-surface p-8 lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
        {label}
      </p>
      <p className="mt-2 text-base text-foreground">{children}</p>
    </div>
  );
}
