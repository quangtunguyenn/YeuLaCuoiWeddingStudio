import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";

/** Về chúng tôi — bố cục editorial với 3 khung ảnh hình viên nhộng, trôi lệch nhịp khi cuộn. */
export function About({ t }: { t: Dict }) {
  const a = t.about;
  const [main, detail, side] = PICKS.about;
  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal="fade">{a.eyebrow}</p>
          <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4.2rem)]">
            <SplitWords text={a.title} />
          </h2>
          <span className="mt-7 block h-px w-24 bg-gold" data-line="" />
          <p className="mt-7 text-ink-soft" data-reveal="up">{a.p1}</p>
          <p className="mt-4 text-ink-soft" data-reveal="up" style={{ "--d": "100ms" } as CSSProperties}>{a.p2}</p>
          <blockquote className="mt-8 border-l border-gold pl-5 text-[0.95rem] italic text-ink" data-reveal="up" style={{ "--d": "200ms" } as CSSProperties}>
            {a.note}
          </blockquote>
          <p className="font-script mt-6 text-3xl text-gold-deep" data-reveal="fade" style={{ "--d": "300ms" } as CSSProperties}>{a.sign}</p>
        </div>

        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-[1fr_1.25fr_1fr] items-start gap-3 sm:gap-5">
            <div data-parallax="0.08" className="mt-[30%]">
              <Capsule id={side} alt="Cô dâu chú rể — phim trường My Dream" sizes="(min-width: 1024px) 18vw, 30vw" delay={150} />
            </div>
            <div data-parallax="-0.06">
              <Capsule id={main} alt="Cô dâu áo dài đỏ ngày vu quy" sizes="(min-width: 1024px) 24vw, 38vw" tall />
            </div>
            <div data-parallax="0.14" className="mt-[55%]">
              <Capsule id={detail} alt="Trao nhẫn cưới" sizes="(min-width: 1024px) 18vw, 30vw" focus="50% 50%" delay={300} />
            </div>
          </div>
          {/* Con dấu tròn */}
          <div className="pointer-events-none absolute -top-6 left-[30%] hidden h-24 w-24 place-items-center rounded-full border border-gold/50 bg-ivory/80 backdrop-blur sm:grid" data-reveal="blur">
            <span className="font-script text-center text-xl leading-tight text-gold-deep">Since<br />Mỹ Tho</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capsule({ id, alt, sizes, tall, focus, delay = 0 }: { id: number; alt: string; sizes: string; tall?: boolean; focus?: string; delay?: number }) {
  return (
    <div data-reveal="wipe" style={{ "--d": `${delay}ms` } as CSSProperties} className="overflow-hidden rounded-full">
      <Photo
        id={id}
        alt={alt}
        sizes={sizes}
        focus={focus}
        className={tall ? "aspect-[9/19] rounded-full" : "aspect-[9/16] rounded-full"}
        imgClassName="reveal-img"
      />
    </div>
  );
}
