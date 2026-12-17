"use client";

import { WhatsApp } from "@/components/ui/Icons";
import { trackWhatsAppClick } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/lib/utils";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      onClick={() => trackWhatsAppClick("floating")}
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-lg shadow-black/25 transition-all duration-500 ease-out-expo hover:gap-2 hover:pr-6 sm:bottom-8 sm:right-8"
    >
      <WhatsApp className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 ease-out-expo group-hover:max-w-40">
        Écrivez-nous
      </span>
    </a>
  );
}
