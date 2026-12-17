import { cn } from "@/lib/utils";

/** Vector version of the Inov Concept A-frame mark, so it stays crisp on any background. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 36 22 6h6l16 30h-7L22 6" />
      <path d="M9 29V15l2.75-5 2.75 5v6" />
      <circle cx="30" cy="27.5" r="2.6" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

export default function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 whitespace-nowrap",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      <LogoMark className="h-9 w-auto" />
      <span className="leading-none">
        <span className="block font-display text-[17px] font-bold tracking-[-0.02em]">
          INOV<span className="text-accent">—</span>CONCEPT
        </span>
        <span
          className={cn(
            "mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.32em]",
            tone === "light" ? "text-white/50" : "text-ink/50",
          )}
        >
          Déco & Ameublement
        </span>
      </span>
    </span>
  );
}
