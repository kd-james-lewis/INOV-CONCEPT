import { SERVICES } from "@/lib/constants";

export default function Marquee() {
  const items = SERVICES.map((s) => s.title);
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-5 text-white/80 sm:py-6" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="display px-6 text-2xl sm:px-8 sm:text-4xl">{item}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent sm:h-5 sm:w-5" fill="currentColor">
              <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
