import Image from "next/image";
import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";
import { cn } from "@/lib/utils";

/** Mỗi thẻ một tông: ngà, kem, than, đỏ rượu. */
const TONES = [
  "bg-white text-ink",
  "bg-cream text-ink",
  "bg-ink text-ivory",
  "bg-wine text-ivory",
];

/** Điểm khác biệt — thẻ chồng lớp: mỗi thẻ dính ở đỉnh màn hình, thẻ sau trượt lên đè lên thẻ trước. */
export function Why({ t }: { t: Dict }) {
  const w = t.why;
  return (
    <section className="keep-fx section relative">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow" data-reveal="fade">{w.eyebrow}</p>
            <h2 className="h-display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)]">
              <SplitWords text={w.title} />
            </h2>
          </div>
          <p className="font-script text-[clamp(2rem,3.4vw,3rem)] text-gold-deep md:col-span-4 md:text-right" data-reveal="fade">
            Since Mỹ Tho
          </p>
        </div>

        <ol className="mt-12 md:mt-16">
          {w.items.map((item, i) => {
            const dark = i >= 2;
            return (
              <li
                key={item.title}
                className="sticky mb-6 md:mb-10"
                style={{ top: `calc(var(--header-h) + 1rem + ${i * 1.1}rem)` } as CSSProperties}
              >
                <article
                  className={cn(
                    "grid overflow-hidden rounded-[26px] shadow-[0_-18px_50px_-30px_rgba(30,28,26,.45),0_30px_60px_-40px_rgba(30,28,26,.5)] md:grid-cols-[1.05fr_1fr]",
                    TONES[i],
                  )}
                >
                  <div className="relative h-56 overflow-hidden sm:h-72 md:h-[min(58vh,470px)]">
                    <Photo
                      id={PICKS.why[i]}
                      alt={item.title}
                      sizes="(min-width: 768px) 52vw, 100vw"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out)] hover:scale-105"
                    />
                  </div>
                  <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-10 md:p-12">
                    <div className="flex items-start justify-between gap-6">
                      <Image src="/brand/rings.png" alt="" width={44} height={44} className="h-10 w-10 opacity-90" />
                      <span
                        className={cn("h-display tabular text-[clamp(4rem,8vw,7.5rem)] leading-[0.8]", dark ? "text-gold-light/90" : "text-gold-deep")}
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="h-display text-[clamp(2rem,3.4vw,3.2rem)]">{item.title}</h3>
                      <span className={cn("mt-5 block h-px w-16", dark ? "bg-gold-light/60" : "bg-gold")} />
                      <p className={cn("mt-5 max-w-md text-[0.98rem]", dark ? "text-ivory/75" : "text-ink-soft")}>{item.desc}</p>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
