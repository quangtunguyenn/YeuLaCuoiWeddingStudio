import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { PICKS, photo } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";

/** Ảnh nền đổi theo màn hình (art direction): ngang cho desktop, dọc cho mobile — không cắt mất đầu. */
function HeroBackground() {
  const d = photo(PICKS.heroBg);
  const m = photo(PICKS.heroBgMobile);
  const common = { alt: "", fill: true, quality: 75, priority: true } as const;
  const { props: desk } = getImageProps({ ...common, src: d.src, sizes: "100vw" });
  const { props: mob } = getImageProps({ ...common, src: m.src, sizes: "100vw" });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desk.srcSet} sizes="100vw" />
      <source media="(max-width: 767px)" srcSet={mob.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...mob} className="img-cover object-[50%_18%] md:object-[55%_30%]" />
    </picture>
  );
}

export function Hero({ t }: { t: Dict }) {
  const h = t.hero;
  return (
    <section data-scrub="exit" data-mouse-root="" className="relative isolate overflow-hidden pt-[calc(var(--header-h)+1.5rem)]" aria-label="Yêu Là Cưới">
      {/* Nền ảnh: phóng nhẹ + trôi chậm khi cuộn */}
      <div
        className="absolute inset-0 -z-10"
        data-scrub-el=""
        style={{ transform: "translate3d(0, calc(var(--p, 0) * 18%), 0) scale(calc(1 + var(--p, 0) * 0.08))" }}
      >
        {/* trôi nhẹ ngược hướng chuột */}
        <div className="absolute inset-0" style={{ transform: "translate3d(calc(var(--mx, 0) * -16px), calc(var(--my, 0) * -12px), 0)" }}>
          <div className="hero-bg absolute inset-0">
            <HeroBackground />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/35 via-ivory/10 to-ivory" />
        <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-b from-transparent via-ivory/90 to-ivory md:h-[55%] md:via-ivory/85" />
      </div>

      <div className="hero-stage container-x relative flex flex-col items-center pb-20 text-center md:pb-28">
        {/* Bộ ba polaroid */}
        <div className="relative w-full">
          <Polaroid
            id={PICKS.heroLeft}
            caption={h.left}
            className="absolute left-[-2%] top-[14%] w-[30vw] max-w-[250px] sm:left-[3%] md:left-[6%] md:w-[18vw]"
            rotate={-11}
            drift={{ x: -26, y: -14, r: -16 }}
            delay={650}
            depth={30}
            sizes="(min-width: 768px) 18vw, 30vw"
          />
          <Polaroid
            id={PICKS.heroRight}
            caption={h.right}
            className="absolute right-[-2%] top-[6%] w-[30vw] max-w-[250px] sm:right-[3%] md:right-[6%] md:w-[18vw]"
            rotate={9}
            drift={{ x: 26, y: -18, r: 16 }}
            delay={800}
            depth={42}
            sizes="(min-width: 768px) 18vw, 30vw"
          />
          <div
            data-scrub-el=""
            className="relative mx-auto w-[min(52vw,27vh,280px)] min-w-[170px]"
            style={{ transform: "translate3d(0, calc(var(--p, 0) * -40px), 0) scale(calc(1 - var(--p, 0) * 0.12))" }}
          >
            <div style={{ transform: "translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * 10px), 0)" }}>
            <div className="drop-in" style={{ "--d": "450ms", "--r0": "-4deg" } as CSSProperties}>
              <figure className="polaroid">
                <Photo id={PICKS.heroCenter} alt="Cô dâu chú rể — concept Gallery" priority sizes="(min-width: 768px) 300px, 54vw" className="aspect-[4/5]" />
                <figcaption className="font-script mt-2 text-[clamp(1.35rem,2.2vw,1.9rem)] text-ink">{h.polaroid}</figcaption>
              </figure>
            </div>
            </div>
          </div>
        </div>

        <p className="eyebrow mt-8 md:mt-10" data-reveal="fade" style={{ "--d": "1400ms" } as CSSProperties}>
          {h.eyebrow}
        </p>
        <h1 className="h-display mt-4 max-w-[16ch] text-[clamp(2.7rem,6.6vw,6.2rem)] text-ink">
          <SplitWords text={h.title1} className="block" delay={1500} />
          <span className="block">
            <SplitWords text={h.title2} delay={1500} start={h.title1.split(" ").length} />{" "}
            <em className="text-gold-deep">
              <SplitWords text={h.titleEm} delay={1500} start={h.title1.split(" ").length + h.title2.split(" ").length} />
            </em>{" "}
            <SplitWords text={h.title3} delay={1500} start={h.title1.split(" ").length + h.title2.split(" ").length + 1} />
          </span>
        </h1>
        <p className="hero-lead mt-6 max-w-[34rem] text-[0.95rem] leading-relaxed text-ink-soft md:text-base" data-reveal="up" style={{ "--d": "1950ms" } as CSSProperties}>
          {h.lead}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-reveal="up" style={{ "--d": "2100ms" } as CSSProperties}>
          <a href="#booking" className="btn btn-dark" data-magnetic="">
            {h.cta}
            <Arrow />
          </a>
          <a href="#albums" className="btn btn-line text-ink" data-magnetic="">
            {h.cta2}
          </a>
        </div>

        {/* Huy hiệu tròn xoay — đặt lịch */}
        <a
          href="#booking"
          data-magnetic=""
          className="group absolute bottom-10 right-[clamp(1.25rem,4.5vw,3.5rem)] hidden h-32 w-32 place-items-center rounded-full bg-white/70 backdrop-blur-md transition-transform duration-500 hover:scale-105 lg:grid xl:h-36 xl:w-36"
        >
          <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text className="fill-ink text-[9.5px] uppercase" style={{ letterSpacing: "0.32em", fontFamily: "var(--font-body)" }}>
              <textPath href="#badge-circle">Đặt lịch tư vấn · Book a date · </textPath>
            </text>
          </svg>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold-light transition-colors group-hover:bg-gold group-hover:text-white">
            <Arrow className="h-4 w-4 -rotate-45" />
          </span>
          <span className="sr-only">{h.cta}</span>
        </a>

        {/* Gợi ý cuộn */}
        <div className="absolute bottom-10 left-[clamp(1.25rem,4.5vw,3.5rem)] hidden items-center gap-3 lg:flex" aria-hidden="true">
          <span className="relative h-14 w-px overflow-hidden bg-line">
            <span className="scroll-cue absolute inset-0 bg-ink" />
          </span>
          <span className="eyebrow [writing-mode:vertical-rl]">{h.scroll}</span>
        </div>
      </div>
    </section>
  );
}

function Polaroid({
  id,
  caption,
  className,
  rotate,
  drift,
  delay,
  depth,
  sizes,
}: {
  id: number;
  caption: string;
  className: string;
  rotate: number;
  drift: { x: number; y: number; r: number };
  delay: number;
  depth: number;
  sizes: string;
}) {
  return (
    <div
      data-scrub-el=""
      className={className}
      style={{
        transform: `translate3d(calc(var(--p, 0) * ${drift.x}vw), calc(var(--p, 0) * ${drift.y}vh), 0) rotate(calc(var(--p, 0) * ${drift.r}deg))`,
      }}
    >
      <div style={{ transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth * 0.7}px), 0)` }}>
      <div className="drop-in" style={{ "--d": `${delay}ms`, "--r0": `${rotate * 2}deg` } as CSSProperties}>
        <div style={{ transform: `rotate(${rotate}deg)` }}>
          <figure className="polaroid mobile-still animate-[float-y_6s_ease-in-out_infinite]" style={{ animationDelay: `${delay}ms` }}>
            <Photo id={id} alt={caption} sizes={sizes} className="aspect-[4/5]" />
            <figcaption className="font-script mt-1.5 hidden text-[clamp(1rem,1.5vw,1.4rem)] leading-none text-ink sm:block">{caption}</figcaption>
          </figure>
        </div>
      </div>
      </div>
    </div>
  );
}

export function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}
