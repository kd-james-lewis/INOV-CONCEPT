"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Close } from "@/components/ui/Icons";
import type { Project } from "@/lib/images";
import { imageUrl } from "@/lib/images";

interface LightboxProps {
  items: Project[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export default function Lightbox({ items, index, onChange }: LightboxProps) {
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && items[index] !== undefined;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") onChange(((index ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  if (!open || index === null) return null;
  const item = items[index];
  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="animate-fade-in fixed inset-0 z-[60] flex flex-col bg-ink/95 text-white backdrop-blur-md"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="font-display text-sm font-semibold tabular-nums text-white/60">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onChange(null)}
          aria-label="Fermer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-ink"
        >
          <Close className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24" onClick={() => onChange(null)}>
        <div key={item.id} className="animate-fade-in relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          <Image
            src={imageUrl(item.image)}
            alt={item.title}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Photo précédente"
          className="absolute left-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-ink sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Photo suivante"
          className="absolute right-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-ink sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="flex items-end justify-between gap-4 px-5 pb-6 pt-4 sm:px-8">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
            {item.category} · {item.location}
          </p>
          <p className="mt-1.5 font-display text-lg font-semibold sm:text-xl">{item.title}</p>
        </div>
        <div className="flex shrink-0 gap-2 sm:hidden">
          <button type="button" onClick={prev} aria-label="Photo précédente" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={next} aria-label="Photo suivante" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
