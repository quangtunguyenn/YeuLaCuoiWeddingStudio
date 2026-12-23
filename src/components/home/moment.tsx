import type { CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { Photo } from "@/components/ui/photo";

/** photos/zoom1.jpg — ảnh dọc nằm trong khung vòm khi chưa cuộn. */
const PHOTO_ARCH = 230;
/** photos/zoom3.jpg (đã cắt riêng ảnh chính, bỏ phần ghép) — ảnh tràn màn hình khi khung nở ra (zoom out). */
const PHOTO_FULL = 231;

/**
 * "Khoảnh khắc" — scroll-trigger ghim màn hình:
 *  0 → 0.55: khung ảnh hình vòm nở thành ảnh tràn màn hình, hai dòng chữ lớn trượt ra hai bên
 *  0.5 → 1 : phủ tối, chữ viết tay hiện, câu chuyện sáng dần từng chữ theo nhịp cuộn
 * Biến --p do MotionRoot cập nhật (data-scrub="pin"); --e là tiến trình mở khung (0..1).
 */
export function Moment({ t }: { t: Dict }) {
  const m = t.moment;
  const words = m.text.split(" ");
  const step = 0.3 / words.length;
  return (
    <section
      data-scrub="pin"
      data-pin=""
      aria-label={m.top + " " + m.bottom}
      className="relative h-[300vh] bg-ivory [--mf:52%_42%] md:[--mf:50%_30%] [--ix:12%] [--it:12%] [--ib:30%] md:[--ix:25%] md:[--it:18%] md:[--ib:18%] lg:[--ix:35%] lg:[--it:14%] lg:[--ib:14%] [--ixn:0.12] [--ivn:0.42] [--io:50%_28.57%] md:[--ixn:0.25] md:[--ivn:0.36] md:[--io:50%_50%] lg:[--ixn:0.35] lg:[--ivn:0.28]"
      style={{ "--e": "min(1, calc(var(--p, 0) / 0.55))" } as CSSProperties}
    >
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Khung ảnh nở ra */}
        <div
          data-scrub-el=""
          className="absolute inset-0"
          style={{
            clipPath:
              "inset(calc((1 - var(--e)) * var(--it)) calc((1 - var(--e)) * var(--ix)) calc((1 - var(--e)) * var(--ib)) calc((1 - var(--e)) * var(--ix)) round calc((1 - var(--e)) * 50vw) calc((1 - var(--e)) * 50vw) calc((1 - var(--e)) * 8px) calc((1 - var(--e)) * 8px))",
          }}
        >
          {/* zoom2: ảnh tràn màn hình, lùi dần (zoom out) khi khung mở */}
          <div className="absolute inset-0 origin-[50%_30%]" style={{ transform: "scale(calc(1.25 - var(--e) * 0.25))" }}>
            <Photo id={PHOTO_FULL} alt={m.caption} sizes="100vw" focus="var(--mf)"  className="h-full w-full" />
          </div>
          {/* zoom1: ảnh dọc vừa khít khung vòm lúc chưa cuộn, mờ dần khi khung nở ra */}
          <div
            className="absolute"
            style={{
              top: "var(--it)",
              bottom: "var(--ib)",
              left: "var(--ix)",
              right: "var(--ix)",
              opacity: "calc(1 - (var(--e) - 0.15) * 2.2)",
              // phóng to đúng nhịp khung vòm để ảnh luôn phủ kín khung (không lộ mép) trong lúc mờ dần
              transform:
                "scale(max(calc((1 - 2 * var(--ixn) * (1 - var(--e))) / (1 - 2 * var(--ixn))), calc((1 - var(--ivn) * (1 - var(--e))) / (1 - var(--ivn)))))",
              transformOrigin: "var(--io)",
            }}
          >
            <Photo id={PHOTO_ARCH} alt="" sizes="(min-width: 768px) 32vw, 80vw" focus="50% 18%"  className="h-full w-full" />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/25"
            style={{ opacity: "calc((var(--p, 0) - 0.45) * 4)" }}
          />
        </div>

        {/* Hai dòng chữ lớn hai bên khung */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <p
            className="h-display absolute bottom-[calc(6%+3.4rem)] left-[6%] max-w-[88%] md:bottom-auto text-[clamp(2.6rem,6.2vw,6.6rem)] leading-[0.95] text-ink md:top-[22%] md:left-[4%] md:max-w-[20vw] lg:left-[6%] lg:max-w-[27vw]"
            style={{ transform: "translate3d(calc(var(--e) * -40vw), 0, 0)", opacity: "calc(1 - var(--e) * 1.8)" }}
          >
            {m.top}
          </p>
          <p
            className="h-display absolute bottom-[6%] left-[16%] max-w-[70%] text-left md:left-auto md:right-[4%] lg:right-[6%] md:text-right text-[clamp(2.6rem,6.2vw,6.6rem)] italic leading-[0.95] text-gold-deep md:bottom-[22%] md:max-w-[20vw] lg:max-w-[27vw]"
            style={{ transform: "translate3d(calc(var(--e) * 40vw), 0, 0)", opacity: "calc(1 - var(--e) * 1.8)" }}
          >
            {m.bottom}
          </p>
          <span
            className="absolute left-1/2 top-1/2 h-24 w-px -translate-x-1/2 -translate-y-1/2 bg-ivory/70"
            style={{ opacity: "calc(1 - var(--e) * 3)" }}
          />
        </div>

        {/* Lớp chữ sau khi ảnh tràn màn hình */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory"
          style={{ opacity: "calc((var(--p, 0) - 0.5) * 7)" }}
        >
          <p
            className="font-script text-[clamp(3.6rem,10vw,9rem)] leading-none text-gold-light"
            style={{ transform: "translate3d(0, calc((1 - min(1, (var(--p, 0) - 0.5) * 5)) * 40px), 0)" }}
          >
            Yêu là cưới
          </p>
          <p className="h-display mt-6 max-w-[22ch] text-[clamp(1.7rem,3.6vw,3.3rem)] leading-[1.18] md:max-w-[30ch]">
            {words.map((w, i) => (
              <span
                key={i}
                style={{ opacity: `max(0.18, calc((var(--p, 0) - ${(0.6 + i * step).toFixed(4)}) * 22))` }}
              >
                {w}{i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <p className="mt-8 text-[0.66rem] uppercase tracking-[0.35em] text-ivory/70">{m.caption}</p>
        </div>
      </div>
    </section>
  );
}
