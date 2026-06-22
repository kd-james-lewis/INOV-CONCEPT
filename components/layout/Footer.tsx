import Image from "next/image";
import Link from "next/link";
import { CONTACT, NAV_LINKS, SITE, SOCIAL } from "@/lib/constants";
import { imageUrl } from "@/lib/images";
import { getWhatsAppUrl } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src={imageUrl("logo.jpg")}
              alt={SITE.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover ring-1 ring-stone-700"
            />
            <div>
              <p className="font-serif text-xl text-white">{SITE.legalName}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                {SITE.tagline}
              </p>
            </div>
          </Link>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-stone-400">
            {SITE.slogan} Spécialistes en décoration intérieure, ameublement
            sur mesure et aménagement d&apos;espaces résidentiels et
            commerciaux à {SITE.location}.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Navigation
          </h3>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-stone-400 transition hover:text-brand-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-stone-400">
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-brand-light"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition hover:text-brand-light"
              >
                {CONTACT.email}
              </a>
            </li>
            <li>{SITE.location}</li>
          </ul>

          <div className="mt-6 flex gap-4">
            <SocialLink href={SOCIAL.facebook} label="Facebook" />
            <SocialLink href={SOCIAL.instagram} label="Instagram" />
            <SocialLink href={SOCIAL.tiktok} label="TikTok" />
            <SocialLink href={SOCIAL.linkedin} label="LinkedIn" />
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
          </p>
          <p>{SITE.url.replace("https://", "")}</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-stone-400 transition hover:text-brand-light"
    >
      {label.slice(0, 2)}
    </a>
  );
}
