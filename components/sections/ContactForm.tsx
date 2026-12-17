"use client";

import { FormEvent, useState } from "react";
import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { Check, WhatsApp } from "@/components/ui/Icons";
import { trackContactFormSubmit, trackWhatsAppClick } from "@/lib/analytics";
import { CITIES, SERVICES } from "@/lib/constants";
import { cn, getWhatsAppUrl } from "@/lib/utils";

type Errors = Partial<Record<"name" | "phone" | "email" | "service" | "message", string>>;

interface Payload {
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  message: string;
}

function buildLeadMessage(p: Payload): string {
  return [
    "Bonjour Inov Concept, je souhaite un devis.",
    "",
    `Nom : ${p.name}`,
    `Téléphone : ${p.phone}`,
    p.email ? `Email : ${p.email}` : null,
    p.city ? `Ville : ${p.city}` : null,
    `Service : ${p.service}`,
    "",
    p.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

function validate(p: Payload): Errors {
  const errors: Errors = {};
  if (p.name.length < 2) errors.name = "Indiquez votre nom.";
  if (p.phone.replace(/\D/g, "").length < 8) errors.phone = "Numéro de téléphone invalide.";
  if (p.email && !/^\S+@\S+\.\S+$/.test(p.email)) errors.email = "Adresse email invalide.";
  if (!p.service) errors.service = "Choisissez un service.";
  if (p.message.length < 10) errors.message = "Décrivez votre projet en quelques mots.";
  return errors;
}

export default function ContactForm({ defaultService }: { defaultService?: string }) {
  const initialService = SERVICES.find((s) => s.id === defaultService)?.title ?? "";
  const [service, setService] = useState(initialService);
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: Payload = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      service,
      city,
    };

    const found = validate(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"], [data-group="${first}"] button`)?.focus();
      trackContactFormSubmit(false);
      return;
    }

    const url = getWhatsAppUrl(buildLeadMessage(payload));
    trackContactFormSubmit(true);
    trackWhatsAppClick("contact_form");
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
    form.reset();
    setService("");
    setCity("");
  }

  if (sentUrl) {
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center" role="status">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white">
          <Check className="h-8 w-8" />
        </span>
        <h3 className="display mt-8 text-4xl sm:text-5xl">Presque fini !</h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink/65">
          WhatsApp s&apos;est ouvert avec votre demande déjà rédigée. Il ne reste
          plus qu&apos;à appuyer sur <strong className="text-ink">Envoyer</strong>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white"
          >
            <WhatsApp className="h-5 w-5" /> Rouvrir WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSentUrl(null)}
            className="inline-flex h-12 items-center rounded-full border border-ink/15 px-6 text-sm font-semibold transition hover:border-ink"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Nom complet" name="name" autoComplete="name" error={errors.name} required />
        <Field
          label="Téléphone / WhatsApp"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+237 6XX XX XX XX"
          error={errors.phone}
          required
        />
      </div>

      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} hint="Facultatif" />

      <ChipGroup
        label="Service souhaité"
        name="service"
        options={[...SERVICES.map((s) => s.title), "Autre"]}
        value={service}
        onChange={(v) => {
          setService(v);
          setErrors((e) => ({ ...e, service: undefined }));
        }}
        error={errors.service}
        required
      />

      <ChipGroup
        label="Ville"
        name="city"
        options={[...CITIES, "Autre"]}
        value={city}
        onChange={setCity}
        hint="Facultatif"
      />

      <div>
        <Label htmlFor="message" required>
          Décrivez votre projet
        </Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Type de projet, dimensions, style, délais souhaités…"
          className={inputClass(Boolean(errors.message), "resize-y")}
        />
        <ErrorText id="message-error" error={errors.message} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={cn(buttonClass("primary", "lg"), "w-full sm:w-auto")}>
          <span className="inline-flex items-center gap-2.5">
            <WhatsApp className="h-5 w-5" /> Envoyer via WhatsApp
          </span>
          <ButtonArrow size="lg" />
        </button>
        <p className="text-xs leading-relaxed text-ink/50 sm:max-w-[14rem]">
          Votre demande s&apos;ouvre dans WhatsApp, prête à être envoyée.
        </p>
      </div>
    </form>
  );
}

function inputClass(invalid: boolean, extra = "") {
  return cn(
    "w-full rounded-2xl border bg-white px-5 py-4 text-[15px] text-ink placeholder:text-ink/35 outline-none transition focus:border-ink focus:ring-4 focus:ring-ink/5",
    invalid ? "border-red-600" : "border-ink/12",
    extra,
  );
}

function Label({
  htmlFor,
  required,
  hint,
  children,
}: {
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2.5 flex items-baseline justify-between text-sm font-semibold text-ink">
      <span>
        {children}
        {required && <span className="text-accent"> *</span>}
      </span>
      {hint && <span className="text-xs font-medium text-ink/40">{hint}</span>}
    </label>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-700">
      {error}
    </p>
  );
}

function Field({
  label,
  name,
  error,
  hint,
  required,
  ...props
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={name} required={required} hint={hint}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type="text"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(Boolean(error))}
        {...props}
      />
      <ErrorText id={`${name}-error`} error={error} />
    </div>
  );
}

function ChipGroup({
  label,
  name,
  options,
  value,
  onChange,
  error,
  hint,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <fieldset data-group={name} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="w-full">
        <Label required={required} hint={hint}>
          {label}
        </Label>
      </legend>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(selected ? "" : option)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all",
                selected
                  ? "border-ink bg-ink text-white"
                  : cn(
                      "bg-white text-ink/70 hover:border-ink hover:text-ink",
                      error ? "border-red-400" : "border-ink/12",
                    ),
              )}
            >
              {selected && <Check className="h-3.5 w-3.5 text-accent" />}
              {option}
            </button>
          );
        })}
      </div>
      <ErrorText id={`${name}-error`} error={error} />
    </fieldset>
  );
}
