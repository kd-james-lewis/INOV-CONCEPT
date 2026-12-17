import ContactForm from "@/components/sections/ContactForm";
import PageHero from "@/components/sections/PageHero";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, WhatsApp } from "@/components/ui/Icons";
import { CITIES, CONTACT, SITE } from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contactez ${SITE.name} pour un devis gratuit. Téléphone, WhatsApp et formulaire en ligne.`,
  path: "/contact",
});

const channels = [
  {
    label: "WhatsApp",
    value: CONTACT.phone,
    href: getWhatsAppUrl(),
    external: true,
    Icon: WhatsApp,
    className: "bg-[#25D366] text-white",
    iconClass: "bg-white/20",
  },
  {
    label: "Téléphone",
    value: CONTACT.phone,
    href: `tel:+${CONTACT.phoneRaw}`,
    external: false,
    Icon: Phone,
    className: "bg-ink-3 text-white hover:bg-ink-2",
    iconClass: "bg-white/10",
  },
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
    Icon: Mail,
    className: "bg-ink-3 text-white hover:bg-ink-2",
    iconClass: "bg-white/10",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Parlons de votre <span className="text-accent">projet.</span>
          </>
        }
        subtitle="Devis gratuit et sans engagement. Notre équipe vous répond sous 24 heures."
      >
        <div
          className="animate-rise mt-12 grid gap-3 sm:grid-cols-3"
          style={{ "--rise-delay": "320ms" } as React.CSSProperties}
        >
          {channels.map(({ label, value, href, external, Icon, className, iconClass }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group flex items-center gap-4 rounded-2xl p-4 transition-colors ${className}`}
            >
              <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
                  {label}
                </span>
                <span className="mt-0.5 block truncate text-sm font-semibold">{value}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ink/55">
                <span className="text-accent">✦</span> Demande de devis
              </p>
              <h2 className="display mt-6 text-4xl sm:text-5xl">
                Quelques infos, et c&apos;est parti.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink/65">
                Remplissez le formulaire : WhatsApp s&apos;ouvre avec votre demande,
                prête à envoyer. Joignez-y des photos de votre espace pour un devis
                plus précis.
              </p>

              <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10 text-sm">
                <li className="flex items-center gap-4 py-4">
                  <Clock className="h-5 w-5 text-accent" />
                  <span>
                    <span className="block font-semibold">Réponse sous 24h</span>
                    <span className="text-ink/55">Devis gratuit et sans engagement</span>
                  </span>
                </li>
                <li className="flex items-center gap-4 py-4">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>
                    <span className="block font-semibold">{CITIES.join(" · ")}</span>
                    <span className="text-ink/55">Cameroun</span>
                  </span>
                </li>
              </ul>
            </div>
          </aside>

          <div className="rounded-[2rem] bg-paper-2 p-6 sm:p-10 lg:col-span-8">
            <ContactForm defaultService={typeof service === "string" ? service : undefined} />
          </div>
        </div>
      </section>
    </>
  );
}
