declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "js",
      targetId: string | Date,
      config?: Record<string, string | number | boolean>,
    ) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined" || !window.gtag || !GA_MEASUREMENT_ID) {
    return;
  }

  window.gtag("event", eventName, params);
}

export function trackWhatsAppClick(source: string) {
  trackEvent("whatsapp_click", {
    event_category: "engagement",
    event_label: source,
  });
}

export function trackContactFormSubmit(success: boolean) {
  trackEvent("contact_form_submit", {
    event_category: "lead_generation",
    success: success ? "true" : "false",
  });
}
