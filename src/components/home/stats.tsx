import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";

export function Stats({ t }: { t: Dict }) {
  return (
    <section className="relative bg-ivory" aria-label="Số liệu">
      <div className="container-x">
        <div className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {t.stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal="up"
              style={{ "--d": `${i * 90}ms` } as CSSProperties}
              className="flex flex-col items-center justify-center gap-1 border-line px-3 py-8 text-center md:py-10 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-line md:[&:not(:last-child)]:border-r"
            >
              <span className="h-display tabular text-[clamp(2.6rem,5vw,4rem)] leading-none text-ink">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-gold-deep">{s.suffix}</span>
              </span>
              <span className="text-[0.78rem] text-ink-soft md:text-sm">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-3 text-center text-sm text-ink-soft md:items-center" data-reveal="fade">
          <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0 md:mt-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-wine/50" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-wine" />
          </span>
          <span>{t.urgency}</span>
        </p>
      </div>
    </section>
  );
}
