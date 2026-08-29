"use client";

import { FormEvent, useState } from "react";
import { trackContactFormSubmit, trackWhatsAppClick } from "@/lib/analytics";
import { SERVICES } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

type FormStatus = "idle" | "success";

function buildLeadMessage(payload: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}): string {
  return [
    "Bonjour Inov Concept, je souhaite un devis.",
    "",
    `Nom : ${payload.name}`,
    `Téléphone : ${payload.phone}`,
    `Email : ${payload.email}`,
    `Service : ${payload.service}`,
    "",
    payload.message,
  ].join("\n");
}

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    trackContactFormSubmit(true);
    trackWhatsAppClick("contact_form");
    window.open(getWhatsAppUrl(buildLeadMessage(payload)), "_blank", "noopener,noreferrer");
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Nom complet" name="name" required />
        <Field label="Téléphone" name="phone" type="tel" required />
      </div>

      <Field label="Email" name="email" type="email" required />

      <div>
        <label
          htmlFor="service"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Service souhaité
        </label>
        <select
          id="service"
          name="service"
          required
          className="w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
          defaultValue=""
        >
          <option value="" disabled>
            Sélectionnez un service
          </option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Autre">Autre</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Décrivez votre projet
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Type de projet, dimensions, délais souhaités..."
          className="w-full resize-y rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-sm bg-brand px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-brand-dark sm:w-auto"
      >
        Envoyer via WhatsApp
      </button>

      {status === "success" && (
        <p className="rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          WhatsApp s&apos;ouvre avec votre message. Envoyez-le pour que nous
          puissions vous répondre.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
      />
    </div>
  );
}
