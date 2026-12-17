import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function ProcessSection({ index = "03" }: { index?: string }) {
  return (
    <section className="bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index={index}
          eyebrow="Notre méthode"
          title={
            <>
              De l&apos;idée à la pose,
              <br />
              <span className="text-accent">en 4 étapes.</span>
            </>
          }
          description="Un seul interlocuteur du premier message jusqu'à l'installation. Simple, clair, sans surprise."
        />

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className={cn(
                "group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 transition-colors duration-500",
                i === 3 ? "bg-ink text-white" : "bg-paper text-ink hover:bg-ink hover:text-white",
              )}
            >
              <span
                className={cn(
                  "display text-[5.5rem] leading-none",
                  i === 3 ? "text-accent" : "text-outline-ink group-hover:text-outline",
                )}
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{step.title}</h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    i === 3 ? "text-white/85" : "text-ink/65 group-hover:text-white/65",
                  )}
                >
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
