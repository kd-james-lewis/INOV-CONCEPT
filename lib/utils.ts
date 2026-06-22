import { CONTACT } from "./constants";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? CONTACT.whatsappMessage);
  return `https://wa.me/${CONTACT.phoneRaw}?text=${text}`;
}
