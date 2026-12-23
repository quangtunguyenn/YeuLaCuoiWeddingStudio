"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type Lenis from "lenis";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/** Màn ảnh so với concept đang xem: đang hiện / đã qua (kéo lên) / chưa tới (chờ bên dưới). */
function clipFor(i: number, active: number) {
  if (i === active) return "inset(0% 0% 0% 0%)";
  return i < active ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";
}

/**
 * Concept — "từng chương" ghim màn hình: cuộn dọc lần lượt chuyển qua 6 concept.
 * Trái: mục lục concept (đang xem nổi bật, bấm để nhảy). Phải: khung vòm lớn + polaroid phụ chồng lệch,
 * đổi ảnh bằng hiệu ứng kéo màn; phía sau là số chương khổng lồ viền vàng.
 */
export function Concepts({ t }: { t: Dict }) {
  const c = t.concepts;
  const n = c.items.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  /** Desktop (≥1024px): cuộn để chuyển concept. Mobile/tablet: không ghim, ảnh tự chuyển + bấm thanh tiến trình. */
  const [wide, setWide] = useState(true);
  /** đổi số này để khởi động lại bộ đếm tự chuyển (khi người xem bấm chọn) */
  const [tap, setTap] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mobile: tự chuyển concept mỗi 4.5s khi section đang trên màn hình
  useEffect(() => {
    const el = ref.current;
    if (wide || !el) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setActive((a) => (a + 1) % n), 4500);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [wide, n, tap]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !wide) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (el.hasAttribute("data-done")) return; // đã thu gọn: giữ concept đang xem, đổi bằng cách bấm
      const r = el.getBoundingClientRect();
      const p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setActive(Math.floor(p * n));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [n, wide]);

  /** Bấm tên concept → cuộn tới đúng "chương" (hoặc đổi ngay nếu section đã thu gọn). */
  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (!wide) {
      setActive(i);
      setTap((v) => v + 1);
      return;
    }
    if (el.hasAttribute("data-done")) return setActive(i);
    const y = el.offsetTop + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / n);
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const item = c.items[active];
  return (
    <section
      id="concepts"
      ref={ref}
      data-pin={wide ? "" : undefined}
      className="relative bg-cream lg:h-[var(--pin-h)]"
      style={{ "--pin-h": `calc(${n} * 70svh + 100svh)` } as CSSProperties}
    >
      <div className="relative flex h-[100svh] max-h-[60rem] lg:sticky lg:top-0 lg:max-h-none flex-col overflow-hidden pt-[calc(var(--header-h)+0.5rem)] lg:pt-[var(--header-h)]">
        {/* số chương khổng lồ phía sau */}
        <span
          key={`num-${active}`}
          aria-hidden="true"
          className="h-display tabular pointer-events-none absolute -left-[3vw] top-[16%] select-none text-[clamp(11rem,34vw,34rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(176,141,76,0.38)] animate-[card-in_1s_var(--ease-out)_both] lg:-right-[3vw] lg:left-auto lg:top-[6%]"
        >
          0{active + 1}
        </span>

        <div className="container-x relative grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-4 pb-6 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-12 lg:pb-0">
          {/* Cột chữ */}
          <div className="lg:col-span-5">
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 className="h-display mt-3 text-[clamp(1.9rem,3.6vw,3.6rem)]">{c.title}</h2>
            <p className="mt-4 hidden max-w-md text-ink-soft xl:block">{c.lead}</p>

            <ol className="mt-7 hidden border-t border-line lg:block">
              {c.items.map((it, i) => (
                <li key={it.name} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex w-full items-baseline gap-4 py-2 text-left"
                  >
                    <span className={cn("tabular w-6 text-xs transition-colors duration-500", i === active ? "text-gold-deep" : "text-ink/65")}>
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "h-display flex-1 text-[clamp(1.35rem,1.8vw,1.85rem)] transition-all duration-700 ease-[var(--ease-out)]",
                        i === active ? "translate-x-3 italic text-ink" : "text-ink/65 group-hover:text-ink",
                      )}
                    >
                      {it.name}
                    </span>
                    <span
                      className={cn(
                        "text-[0.6rem] uppercase tracking-[0.25em] text-gold-deep transition-opacity duration-500",
                        i === active ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {it.tag}
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div key={`desc-${active}`} className="mt-6 hidden animate-[card-in_0.8s_var(--ease-out)_both] lg:block">
              <p className="max-w-md text-[0.98rem] leading-relaxed text-ink">{item.desc}</p>
              <a href="#albums" className="link-u mt-4 inline-block text-xs font-medium uppercase tracking-[0.22em]">
                {t.albums.view} →
              </a>
            </div>
          </div>

          {/* Cột ảnh */}
          <div className="relative min-h-0 lg:col-span-7 lg:h-[min(76svh,780px)]">
            <a
              href="#albums"
              data-cursor={c.cursor}
              className="absolute inset-y-0 right-[2%] block w-[62%] overflow-hidden rounded-t-full bg-sand shadow-[0_40px_80px_-40px_rgba(30,28,26,.55)] sm:w-[50%] lg:right-[6%] lg:w-[58%]"
            >
              {PICKS.concepts.map((id, i) => (
                <div
                  key={id}
                  aria-hidden={i !== active}
                  className="absolute inset-0 transition-[clip-path] duration-[1.15s] ease-[var(--ease-io)]"
                  style={{ clipPath: clipFor(i, active), zIndex: i === active ? 2 : 1 }}
                >
                  <Photo
                    id={id}
                    alt={`Concept ${c.items[i].name}`}
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 62vw"
                    
                    className="h-full w-full"
                    imgClassName={cn("transition-transform duration-[1.6s] ease-[var(--ease-out)]", i === active ? "scale-100" : "scale-[1.18]")}
                  />
                </div>
              ))}
              <span className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ivory/85 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.25em] text-ink backdrop-blur">
                {item.tag}
              </span>
            </a>

            {/* polaroid phụ chồng lệch, đổi ảnh trễ nhịp */}
            <div className="absolute bottom-[4%] left-0 z-10 w-[42%] -rotate-[4deg] bg-white p-2 pb-9 shadow-[0_30px_60px_-25px_rgba(30,28,26,.6)] sm:left-[8%] sm:w-[32%] lg:bottom-[6%] lg:left-0 lg:w-[34%] lg:p-3 lg:pb-12">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                {PICKS.conceptsAlt.map((id, i) => (
                  <div
                    key={id}
                    aria-hidden="true"
                    className="absolute inset-0 transition-[clip-path] delay-150 duration-[1.15s] ease-[var(--ease-io)]"
                    style={{ clipPath: clipFor(i, active), zIndex: i === active ? 2 : 1 }}
                  >
                    <Photo id={id} alt="" sizes="(min-width: 1024px) 22vw, 42vw"  className="h-full w-full" />
                  </div>
                ))}
              </div>
              <p
                key={`cap-${active}`}
                className="font-script absolute inset-x-0 bottom-1.5 animate-[fade-in_0.9s_ease_both] whitespace-nowrap px-1 text-center text-[0.95rem] leading-none text-ink sm:text-[1.3rem] lg:bottom-2.5 lg:text-[clamp(1.1rem,1.55vw,1.9rem)]"
              >
                {item.name}
              </p>
            </div>
          </div>

          {/* Mobile/tablet: tên + mô tả + tiến trình */}
          <div className="pr-14 sm:pr-16 lg:hidden">
            <div key={`m-${active}`} className="min-h-[5.5rem] animate-[card-in_0.7s_var(--ease-out)_both]">
              <div className="flex items-baseline gap-3">
                <span className="tabular text-xs text-gold-deep">0{active + 1} / 0{n}</span>
                <h3 className="h-display text-[1.9rem] italic">{item.name}</h3>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{item.desc}</p>
            </div>
            <div className="mt-1 flex gap-1.5">
              {c.items.map((it, i) => (
                <button key={it.name} type="button" onClick={() => jump(i)} aria-label={it.name} className="flex-1 py-2.5">
                  <span className="block h-[2px] overflow-hidden bg-line">
                  <span
                    className={cn(
                      "block h-full origin-left bg-ink transition-transform duration-700 ease-[var(--ease-out)]",
                      i <= active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

