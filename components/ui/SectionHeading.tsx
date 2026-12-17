import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

/** tone="dark" means the section background is dark (text is light). */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(index || eyebrow) && (
        <p
          className={cn(
            "mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]",
            align === "center" && "justify-center",
            dark ? "text-white/60" : "text-ink/55",
          )}
        >
          {index && <span className="text-accent">{index}</span>}
          {index && eyebrow && (
            <span className={cn("h-px w-8", dark ? "bg-white/25" : "bg-ink/25")} />
          )}
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "display text-4xl sm:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            dark ? "text-white/60" : "text-ink/65",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
