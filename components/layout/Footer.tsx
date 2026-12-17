import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  LinkedIn,
  Mail,
  MapPin,
  Phone,
  TikTok,
  WhatsApp,
} from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";
import { CITIES, CONTACT, NAV_LINKS, SERVICES, SITE, SOCIAL } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

const socials = [
  { href: SOCIAL.facebook, label: "Facebook", Icon: Facebook },
  { href: SOCIAL.instagram, label: "Instagram", Icon: Instagram },
  { href: SOCIAL.tiktok, label: "TikTok", Icon: TikTok },
  { href: SOCIAL.linkedin, label: "LinkedIn", Icon: LinkedIn },
];

export default function Footer() {
  return (
    <footer className="grain overflow-hidden bg-ink text-white">
      {/* Big CTA */}
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
          Un projet en tête ?
        </p>
        <Link
          href="/contact"
          className="group mt-6 flex items-end justify-between gap-6 border-b border-white/10 pb-10"
        >
          <span className="display text-[13vw] leading-[0.85] transition-colors duration-500 group-hover:text-accent sm:text-[10vw] xl:text-[8.5rem]">
            Parlons-en<span className="text-accent group-hover:text-white">.</span>
          </span>
          <span className="mb-2 inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45 group-hover:scale-110 sm:h-24 sm:w-24">
            <ArrowUpRight className="h-7 w-7 sm:h-10 sm:w-10" />
          </span>
        </Link>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
            {SITE.slogan} Décoration intérieure, ameublement sur mesure et
            aménagement d&apos;espaces résidentiels et professionnels.
          </p>
          <div className="mt-8 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-white hover:bg-white hover:text-ink"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Navigation" className="lg:col-span-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="footer-link">
                {link.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Services" className="lg:col-span-3">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link href={`/services#${s.id}`} className="footer-link">
                {s.title}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <li>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link inline-flex items-center gap-3"
            >
              <WhatsApp className="h-4 w-4 text-[#25D366]" /> {CONTACT.phone}
            </a>
          </li>
          <li>
            <a href={`tel:+${CONTACT.phoneRaw}`} className="footer-link inline-flex items-center gap-3">
              <Phone className="h-4 w-4 text-accent" /> Appeler
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className="footer-link inline-flex items-center gap-3 break-all">
              <Mail className="h-4 w-4 shrink-0 text-accent" /> {CONTACT.email}
            </a>
          </li>
          <li className="inline-flex items-start gap-3 text-white/60">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {CITIES.join(" · ")}, Cameroun
          </li>
        </FooterCol>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Tous droits réservés.
          </p>
          <p>{SITE.url.replace("https://", "")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
        {title}
      </h3>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}
