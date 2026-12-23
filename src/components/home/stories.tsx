import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { CONTACT } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";

/**
 * Cảm nhận khách hàng — nền ảnh đen trắng lớn, 3 khung ảnh màu chồng lên (kiểu "It must be heaven").
 * Chưa có lời nhận xét gốc từ khách nên không trích dẫn: dẫn link sang 116 đánh giá thật trên Facebook.
 */
export function Stories({ t }: { t: Dict }) {
  const s = t.stories;
  const tilt = ["-rotate-2", "rotate-0 lg:-translate-y-10", "rotate-2"];
  return (
    <section id="stories" data-scrub="view" className="relative overflow-hidden py-[var(--sec-pad)]">
      {/* nền đen trắng, trôi chậm */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div data-scrub-el="" className="absolute inset-[-10%_0]" style={{ transform: "translate3d(0, calc((var(--p, 0.5) - 0.5) * -12%), 0)" }}>
          <Photo id={PICKS.storiesBg} alt="" sizes="100vw" focus="50% 35%" className="h-full w-full" imgClassName="grayscale contrast-[0.9]" />
        </div>
        <div className="absolute inset-0 bg-ivory/80" />
      </div>

      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow" data-reveal="fade">{s.eyebrow}</p>
            <h2 className="h-display mt-4 text-[clamp(2.4rem,4.8vw,4.6rem)] uppercase">
              <SplitWords text={s.title} />
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-ink-soft" data-reveal="up">{s.lead}</p>
            <div className="mt-5 flex flex-wrap gap-2" data-reveal="up" style={{ "--d": "120ms" } as CSSProperties}>
              {s.audiences.map((x) => (
                <span key={x} className="rounded-full border border-ink/15 bg-ivory/70 px-3 py-1 text-xs">{x}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6 lg:mt-20 lg:gap-10">
          {s.items.map((item, i) => (
            <figure key={item.names} className={`group ${tilt[i]} transition-transform duration-700 hover:rotate-0`} data-reveal="up" style={{ "--d": `${i * 120}ms` } as CSSProperties}>
              <div className="bg-white p-3 pb-0 shadow-[0_30px_60px_-30px_rgba(30,28,26,.55)]">
                <Photo id={PICKS.stories[i]} alt={item.names} sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[4/5]" imgClassName="transition-transform duration-[1.4s] group-hover:scale-105" />
                <figcaption className="px-2 py-5">
                  <p className="font-script text-[2rem] leading-none text-gold-deep">{item.names}</p>
                  <p className="mt-2 text-[0.62rem] uppercase tracking-[0.25em] text-ink-soft">{item.event}</p>
                  <p className="mt-3 text-sm text-ink">{item.text}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left" data-reveal="up">
          <div className="flex items-center gap-4">
            <span className="flex gap-0.5 text-gold" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" /></svg>
              ))}
            </span>
            <span className="h-display text-2xl">{s.rating}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={`${CONTACT.facebookHref}/videos`} target="_blank" rel="noopener noreferrer" className="btn btn-line text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              {s.video}
            </a>
            <a href={`${CONTACT.facebookHref}/reviews`} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              {s.readAll}
            </a>
          </div>
        </div>

        <p className="font-script pointer-events-none mt-12 text-right text-[clamp(3rem,8vw,7rem)] leading-none text-ink/80" aria-hidden="true" data-reveal="blur">
          Yêu là cưới
        </p>
      </div>
    </section>
  );
}
