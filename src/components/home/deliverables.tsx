import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";
import { cn } from "@/lib/utils";

/* ---------------- Dải ảnh chi tiết: chạy vô tận, nhiều hình khối xen chữ viết tay ---------------- */

const SHAPES = [
  { box: "w-[40vw] sm:w-[24vw] lg:w-[15vw] aspect-[3/4] rounded-t-full", y: "" },
  { box: "w-[28vw] sm:w-[16vw] lg:w-[10.5vw] aspect-square rounded-full", y: "-translate-y-[18%]" },
  { box: "w-[34vw] sm:w-[20vw] lg:w-[12.5vw] aspect-[4/5]", y: "translate-y-[10%]", polaroid: true },
  { box: "w-[30vw] sm:w-[18vw] lg:w-[11vw] aspect-[2/3] rounded-[22px]", y: "-translate-y-[8%]" },
  { box: "w-[44vw] sm:w-[26vw] lg:w-[17vw] aspect-[5/4] rounded-[22px]", y: "translate-y-[14%]" },
  { box: "w-[30vw] sm:w-[18vw] lg:w-[11vw] aspect-[3/4] rounded-b-full", y: "-translate-y-[12%]" },
] as const;

function DetailsReel({ words }: { words: string[] }) {
  const items: ReactNode[] = PICKS.details.map((id, i) => {
    const s = SHAPES[i % SHAPES.length];
    const photo = (
      <Photo
        id={id}
        alt=""
        sizes="(min-width: 1024px) 17vw, (min-width: 640px) 26vw, 44vw"
        focus="50% 40%"
        className={cn("shrink-0", s.box)}
        imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover/r:scale-110"
      />
    );
    return (
      <Fragment key={id}>
        <div className={cn("group/r shrink-0", s.y)}>
          {"polaroid" in s ? (
            <div className="-rotate-[5deg] bg-white p-2 pb-8 shadow-[0_24px_40px_-22px_rgba(30,28,26,.5)] transition-transform duration-700 group-hover/r:rotate-0">
              {photo}
            </div>
          ) : (
            <div className="overflow-hidden" style={{ borderRadius: "inherit" }}>
              {photo}
            </div>
          )}
        </div>
        {i % 4 === 3 && (
          <span className="font-script shrink-0 px-2 text-[clamp(2.6rem,6vw,5.5rem)] leading-none text-gold-deep">
            {words[((i + 1) / 4 - 1) % words.length]}
          </span>
        )}
        {i % 4 === 1 && (
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gold" fill="currentColor" aria-hidden="true">
            <path d="M12 2l1.8 6.6L20 10l-6.2 1.6L12 18l-1.8-6.4L4 10l6.2-1.4L12 2z" />
          </svg>
        )}
      </Fragment>
    );
  });
  return (
    <div className="reel-wrap overflow-hidden py-[clamp(2.5rem,5vw,4.5rem)]" aria-hidden="true">
      <div className="reel flex w-max items-center">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-[clamp(1rem,2.4vw,2.25rem)] pr-[clamp(1rem,2.4vw,2.25rem)]">
            {items}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Thành phẩm: mỗi món là một "vật thể" thật ---------------- */

function AlbumBook() {
  const [a, b] = PICKS.deliverables.album;
  return (
    <div className="relative w-[96%] transition-transform duration-700 ease-[var(--ease-out)] [transform:perspective(900px)_rotateX(16deg)] group-hover:[transform:perspective(900px)_rotateX(0deg)]">
      <div className="grid grid-cols-2 rounded-[3px] bg-ivory p-[5px] shadow-[0_30px_40px_-24px_rgba(30,28,26,.6)]">
        <Photo id={a} alt="" sizes="(min-width: 1024px) 12vw, 22vw" className="aspect-[3/4]" />
        <Photo id={b} alt="" sizes="(min-width: 1024px) 12vw, 22vw" className="aspect-[3/4]" />
      </div>
      {/* gáy album */}
      <span className="pointer-events-none absolute inset-y-[5px] left-1/2 w-[14%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,.28)_48%,rgba(255,255,255,.25)_52%,transparent)]" />
    </div>
  );
}

function GateFrame() {
  return (
    <div className="relative flex h-full w-full items-start justify-center">
      {/* giá vẽ */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-[18%] bottom-0 h-[42%] text-ink/70" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M30 0 L8 100 M70 0 L92 100 M50 0 L50 96" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative z-10 mt-[2%] w-[62%] bg-[linear-gradient(135deg,#e8d3a0,#b08d4c_45%,#f1e2bd_60%,#8e6c33)] p-[6px] shadow-[0_26px_40px_-22px_rgba(30,28,26,.6)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-2">
        <div className="bg-ivory p-[5px]">
          <Photo id={PICKS.deliverables.gate} alt="" sizes="(min-width: 1024px) 12vw, 26vw" className="aspect-[2/3]" />
        </div>
      </div>
    </div>
  );
}

function TableFrame() {
  return (
    <div className="relative flex w-full flex-col items-center">
      <div className="relative z-10 w-[66%] rotate-[3deg] bg-ink p-[7px] shadow-[0_26px_36px_-20px_rgba(30,28,26,.65)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:rotate-0">
        <div className="bg-white p-[6px]">
          <Photo id={PICKS.deliverables.table} alt="" sizes="(min-width: 1024px) 12vw, 26vw" className="aspect-[4/5]" />
        </div>
      </div>
      <span className="-mt-2 h-4 w-[80%] rounded-[50%] bg-ink/20 blur-md" />
    </div>
  );
}

function PhoneLink() {
  return (
    <div className="relative w-[50%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-2 group-hover:-rotate-2">
      <div className="rounded-[1.6rem] bg-ink p-[5px] shadow-[0_30px_40px_-22px_rgba(30,28,26,.6)]">
        <div className="relative overflow-hidden rounded-[1.3rem]">
          <Photo id={PICKS.deliverables.phone} alt="" sizes="(min-width: 1024px) 9vw, 22vw" className="aspect-[9/18]" />
          <span className="absolute left-1/2 top-1.5 h-1.5 w-[34%] -translate-x-1/2 rounded-full bg-ink" />
        </div>
      </div>
      <span className="absolute -left-[38%] bottom-[16%] flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ivory px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink shadow-[0_12px_24px_-10px_rgba(30,28,26,.45)]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-gold-deep" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1" />
        </svg>
        HD · Link
      </span>
    </div>
  );
}

const OBJECTS = [AlbumBook, GateFrame, TableFrame, PhoneLink];

/** Con dấu tròn xoay: chữ chạy vòng quanh logo nhẫn. */
function Stamp({ text }: { text: string }) {
  return (
    <div className="relative grid h-32 w-32 shrink-0 place-items-center md:h-40 md:w-40">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full text-ink" aria-hidden="true">
        <defs>
          <path id="ylc-stamp-path" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <text className="fill-current text-[17px] uppercase" style={{ fontFamily: "var(--font-body)" }}>
          <textPath href="#ylc-stamp-path" textLength="486" lengthAdjust="spacing">
            {text}
                      </textPath>
        </text>
      </svg>
      <span className="grid h-[52%] w-[52%] place-items-center rounded-full bg-wine">
        <Image src="/brand/rings.png" alt="" width={64} height={64} className="h-[58%] w-auto brightness-[1.6]" />
      </span>
    </div>
  );
}

/** Cam kết "không phát sinh" + thành phẩm (như vật thể thật) + vé bốc thăm may mắn. */
export function Deliverables({ t }: { t: Dict }) {
  const p = t.promise;
  return (
    <section className="relative overflow-hidden bg-cream pb-[var(--sec-pad)] pt-[clamp(2rem,5vw,4rem)]">
      <DetailsReel words={p.reel} />

      <div className="container-x mt-6 md:mt-10">
        {/* Tiêu đề + con dấu */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow" data-reveal="fade">{p.eyebrow}</p>
            <h2 className="h-display mt-4 text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.95]">
              <SplitWords text={p.titleA} />
              <span className="block italic text-gold-deep" data-reveal="left" style={{ "--d": "250ms" } as CSSProperties}>
                {p.titleB}
              </span>
            </h2>
          </div>
          <div className="flex items-end gap-6 pr-12 md:max-w-sm md:flex-col md:items-end md:pr-0 md:text-right">
            <Stamp text={p.stamp} />
            <p className="text-ink-soft" data-reveal="up">{p.lead}</p>
          </div>
        </div>

        {/* "Bàn trưng bày" thành phẩm */}
        <ul className="relative mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-x-8">
          <span className="pointer-events-none absolute inset-x-0 top-[calc(clamp(13rem,26vw,22rem)+0.25rem)] hidden h-px bg-ink/15 lg:block" aria-hidden="true" />
          {p.items.map((item, i) => {
            const Obj = OBJECTS[i];
            return (
              <li key={item} className="group" data-reveal="up" style={{ "--d": `${i * 110}ms` } as CSSProperties}>
                <div className="flex h-[min(62vw,24rem)] items-end justify-center lg:h-[clamp(13rem,26vw,22rem)]">
                  <Obj />
                </div>
                <div className="mt-5 flex items-baseline gap-3 border-t border-ink/15 pt-3 lg:border-t-0">
                  <span className="tabular text-xs text-gold-deep">0{i + 1}</span>
                  <span className="h-display text-[clamp(1.25rem,2vw,1.7rem)]">{item}</span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Vé bốc thăm */}
        <div className="mt-20 md:mt-28" data-reveal="up">
          <div className="relative mx-auto flex max-w-5xl flex-row overflow-hidden rounded-[14px] shadow-[0_40px_70px_-40px_rgba(109,31,44,.7)] md:rounded-[18px]">
            {/* phần chính */}
            <div className="relative min-w-0 flex-1 bg-wine p-5 text-ivory sm:p-10 md:p-12">
              <div className="absolute inset-2 rounded-[8px] border border-gold-light/25 sm:inset-3 sm:rounded-[10px]" aria-hidden="true" />
              <span className="relative inline-flex items-center gap-1.5 rounded-full border border-gold-light/40 px-2.5 py-0.5 text-[0.52rem] font-medium uppercase tracking-[0.2em] text-gold-light sm:gap-2 sm:px-3 sm:py-1 sm:text-[0.62rem] sm:tracking-[0.25em]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-light" />
                {p.lucky.tag}
              </span>
              <div className="relative mt-3 flex flex-wrap items-end gap-x-5 gap-y-1 sm:mt-5">
                <p className="font-script text-[clamp(2.1rem,6vw,4.6rem)] leading-none text-gold-light">Lucky Draw</p>
                <h3 className="h-display pb-1 text-[clamp(1.05rem,3vw,2.4rem)] uppercase tracking-[0.06em]">{p.lucky.title}</h3>
              </div>
              <p className="relative mt-3 max-w-xl text-[0.8rem] leading-snug text-ivory/90 sm:mt-5 sm:text-base sm:leading-normal">{p.lucky.desc}</p>
              <p className="relative mt-2 text-[0.62rem] italic leading-snug text-ivory/60 sm:mt-3 sm:text-xs">{p.lucky.note}</p>
            </div>

            {/* đường răng cưa + khuyết vé */}
            <div className="relative w-0 border-l-2 border-dashed border-gold/50" aria-hidden="true">
              <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-cream sm:-left-3 sm:-top-3 sm:h-6 sm:w-6" />
              <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-cream sm:-bottom-3 sm:-left-3 sm:h-6 sm:w-6" />
            </div>

            {/* cuống vé */}
            <div className="relative flex w-[31%] shrink-0 flex-col items-center justify-center gap-4 bg-ivory px-2.5 py-6 text-center sm:gap-5 sm:px-8 sm:py-9 md:w-[30%]">
              <span className="eyebrow text-gold-deep max-sm:!text-[0.55rem] max-sm:[writing-mode:vertical-rl] max-sm:rotate-180">Ticket</span>
              <a href="#booking" className="btn btn-dark max-sm:!px-3 max-sm:!py-2.5 max-sm:!text-[0.56rem] max-sm:!leading-tight max-sm:!tracking-[0.12em] max-sm:whitespace-normal" data-magnetic="">
                {t.services.ask}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
