"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { Mail, Phone, WhatsApp } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";
import { trackWhatsAppClick } from "@/lib/analytics";
import { CONTACT, NAV_LINKS, SITE } from "@/lib/constants";
import { cn, getWhatsAppUrl } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll and close with Escape while the menu is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          className={cn(
            "mx-3 mt-3 flex max-w-7xl items-center justify-between rounded-full px-2 py-2 transition-all duration-500 ease-out-expo sm:mx-6 xl:mx-auto",
            scrolled && !open
              ? "border border-white/10 bg-ink/80 shadow-2xl shadow-black/30 backdrop-blur-xl"
              : "border border-transparent",
          )}
        >
          <Link href="/" aria-label={`${SITE.name} — accueil`} className="pl-3">
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(link.href)
                        ? "bg-white text-ink"
                        : "text-white/75 hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("navbar")}
              aria-label="WhatsApp"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#25D366] hover:bg-[#25D366] sm:inline-flex"
            >
              <WhatsApp className="h-5 w-5" />
            </a>
            <Link
              href="/contact"
              className={cn(buttonClass("primary"), "h-11 max-sm:hidden")}
            >
              <span>Devis gratuit</span>
              <ButtonArrow />
            </Link>
            <button
              type="button"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-[2px] w-5 bg-current transition-transform duration-300",
                  open ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-[2px] w-5 bg-current transition-transform duration-300",
                  open ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grain fixed inset-0 z-[45] flex flex-col bg-ink px-6 pb-10 pt-28 transition-[clip-path] duration-700 ease-out-expo lg:hidden",
          open
            ? "[clip-path:circle(150%_at_calc(100%-2.5rem)_2.5rem)]"
            : "[clip-path:circle(0%_at_calc(100%-2.5rem)_2.5rem)]",
        )}
      >
        <nav aria-label="Menu mobile" className="flex-1">
          <ul className="space-y-1">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className={cn(
                  "transition-all duration-700 ease-out-expo",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                )}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "display flex items-baseline gap-4 py-2 text-5xl sm:text-6xl",
                    isActive(link.href) ? "text-accent" : "text-white",
                  )}
                >
                  <span className="font-sans text-xs font-semibold tracking-normal text-white/40">
                    0{i + 1}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={cn(
            "space-y-3 transition-all delay-300 duration-700",
            open ? "opacity-100" : "opacity-0",
          )}
        >
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("navbar_mobile")}
            className="flex h-14 items-center justify-center gap-3 rounded-full bg-[#25D366] font-semibold text-white"
          >
            <WhatsApp className="h-5 w-5" /> Discuter sur WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`tel:+${CONTACT.phoneRaw}`}
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-medium text-white"
            >
              <Phone className="h-4 w-4" /> Appeler
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-medium text-white"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
