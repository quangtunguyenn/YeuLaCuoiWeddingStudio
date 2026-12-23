import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";

/** Trang phục — nền tối sang trọng, chữ viết tay vàng, thẻ ngà kiểu lookbook. */
export function Wardrobe({ t }: { t: Dict }) {
  const w = t.wardrobe;
  const [feature, ...rest] = PICKS.wardrobe;
  const [featureItem, ...restItems] = w.items;

  return (
    <section id="wardrobe" className="grain section relative overflow-hidden bg-ink text-ivory">
      {/* quầng sáng ấm */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[38rem] w-[38rem] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-gold-light" data-reveal="fade">{w.eyebrow}</p>
            <p className="font-script mt-8 text-[clamp(3.6rem,9vw,8rem)] leading-[1] text-gold-light" data-reveal="blur">
              Lookbook
            </p>
            <h2 className="h-display -mt-2 text-[clamp(2rem,4.2vw,3.8rem)] uppercase tracking-[0.04em] md:-mt-4">
              <SplitWords text={w.title} />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-ivory/70" data-reveal="up">{w.lead}</p>
            <a href="#booking" className="btn btn-gold mt-7" data-reveal="up" style={{ "--d": "120ms" } as CSSProperties}>
              {w.cta}
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-7">
          {/* Mẫu nổi bật */}
          <div className="relative lg:col-span-5">
            <div data-reveal="wipe" className="overflow-hidden">
              <Photo id={feature} alt={featureItem.name} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[3/4]" imgClassName="reveal-img" />
            </div>
            <div
              className="relative -mt-20 ml-auto mr-4 w-[78%] bg-ivory p-6 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] sm:mr-6 sm:w-[62%] md:p-7"
              data-reveal="up"
              style={{ "--d": "250ms" } as CSSProperties}
            >
              <p className="font-script text-[2.3rem] leading-none text-gold-deep">Timeless Grace</p>
              <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.25em]">{featureItem.tag} · {featureItem.name}</p>
              <p className="mt-3 text-sm text-ink-soft">{t.services.items[4].desc}</p>
            </div>
          </div>

          {/* Lưới mẫu khác */}
          <div className="scroll-x -mx-[clamp(1.25rem,4.5vw,3.5rem)] flex snap-x gap-4 overflow-x-auto px-[clamp(1.25rem,4.5vw,3.5rem)] lg:col-span-7 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
            {rest.map((id, i) => (
              <figure
                key={id}
                className={`group w-[56vw] shrink-0 snap-start sm:w-[34vw] lg:w-auto ${i % 3 === 1 ? "lg:mt-14" : ""}`}
                data-reveal="up"
                style={{ "--d": `${i * 90}ms` } as CSSProperties}
              >
                <div className="relative overflow-hidden" data-tilt="">
                  <span className="tilt-glare z-10" />
                  <Photo
                    id={id}
                    alt={restItems[i].name}
                    sizes="(min-width: 1024px) 18vw, 56vw"
                    className="aspect-[2/3]"
                    imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-105"
                  />
                  <span className="tabular absolute left-3 top-3 text-xs text-ivory/90 mix-blend-difference">0{i + 2}</span>
                </div>
                <figcaption className="border-b border-white/15 py-3">
                  <span className="block text-[0.6rem] uppercase tracking-[0.25em] text-gold-light">{restItems[i].tag}</span>
                  <span className="h-display mt-1 block text-[1.35rem] md:text-[1.5rem]">{restItems[i].name}</span>
                </figcaption>
              </figure>
            ))}
            <a
              href="#booking"
              className="group flex w-[56vw] shrink-0 snap-start flex-col items-center justify-center gap-4 border border-white/15 p-6 text-center transition-colors hover:bg-gold sm:w-[34vw] lg:w-auto"
            >
              <span className="font-script text-4xl text-gold-light group-hover:text-ink">New arrivals</span>
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-ivory/80 group-hover:text-ink">{w.cta} →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
