"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Dict } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";
import { cn } from "@/lib/utils";

/**
 * Dịch vụ — danh sách kiểu editorial.
 * Desktop: ảnh dính bên cạnh đổi theo mục đang mở (hiệu ứng màn kéo).
 * Mobile/tablet: ảnh mở ra ngay phía trên mục được chọn (ảnh và thông tin đi liền nhau).
 */
export function Services({ t }: { t: Dict }) {
  const s = t.services;
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  const choose = (i: number) => {
    setActive(i);
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    // chờ mục cũ đóng / mục mới mở xong rồi đưa mục vừa chọn vào khung nhìn
    window.setTimeout(() => {
      const el = items.current[i];
      if (!el) return;
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
      const top = el.getBoundingClientRect().top;
      if (top < head || top > window.innerHeight * 0.45) {
        window.scrollTo({ top: window.scrollY + top - head - 12, behavior: "smooth" });
      }
    }, 720);
  };

  return (
    <section id="services" className="section relative">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow" data-reveal="fade">{s.eyebrow}</p>
            <h2 className="h-display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)]">
              <SplitWords text={s.title} />
            </h2>
          </div>
          <p className="font-script text-right text-[clamp(2rem,3.4vw,3rem)] text-gold-deep md:col-span-5" data-reveal="fade">
            Yêu Là Cưới
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Ảnh dính */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-sand md:aspect-[5/4] lg:aspect-[4/5]" data-reveal="wipe">
                {s.items.map((item, i) => (
                  <div
                    key={item.key}
                    className="absolute inset-0 transition-[clip-path] duration-[1.1s] ease-[var(--ease-io)]"
                    style={{ clipPath: i === active ? "inset(0 0 0 0)" : "inset(0 0 100% 0)", zIndex: i === active ? 2 : 1 }}
                    aria-hidden={i !== active}
                  >
                    <Photo
                      id={PICKS.services[i]}
                      alt={item.name}
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="h-full w-full"
                      imgClassName={cn("transition-transform duration-[1.6s] ease-[var(--ease-out)]", i === active ? "scale-100" : "scale-110")}
                    />
                  </div>
                ))}
                <div className="absolute bottom-0 left-0 z-10 flex items-baseline gap-3 bg-ivory px-5 py-3">
                  <span className="h-display tabular text-4xl">0{active + 1}</span>
                  <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">/ 0{s.items.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Danh sách */}
          <ol className="lg:col-span-7">
            {s.items.map((item, i) => {
              const open = i === active;
              return (
                <li
                  key={item.key}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className="border-b border-line"
                  data-reveal="up"
                  style={{ "--d": `${i * 70}ms` } as CSSProperties}
                >
                  {/* Mobile/tablet: ảnh của mục, mở ra ngay phía trên tên mục */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out)] lg:hidden",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                    aria-hidden={!open}
                  >
                    <div className="overflow-hidden">
                      <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[2px] bg-sand md:aspect-[16/9]">
                        <Photo
                          id={PICKS.services[i]}
                          alt={item.name}
                          sizes="(min-width: 768px) 90vw, 100vw"
                          className="h-full w-full"
                          imgClassName={cn("transition-transform duration-[1.4s] ease-[var(--ease-out)]", open ? "scale-100" : "scale-110")}
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-expanded={open}
                    className="group flex w-full items-center gap-4 py-5 text-left md:gap-6 md:py-6"
                  >
                    <span className={cn("tabular w-8 text-xs transition-colors", open ? "text-gold-deep" : "text-ink-soft")}>0{i + 1}</span>
                    <span
                      className={cn(
                        "h-display flex-1 text-[clamp(1.7rem,3.2vw,2.8rem)] transition-[color,transform] duration-500",
                        open ? "translate-x-2 text-ink" : "text-ink/55 group-hover:text-ink",
                      )}
                    >
                      {item.name}
                    </span>
                    <span className="hidden text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft sm:block">{item.short}</span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        open ? "rotate-45 border-ink bg-ink text-ivory" : "border-line",
                      )}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 12 12" className="h-3 w-3" stroke="currentColor" strokeWidth="1.3">
                        <path d="M6 1v10M1 6h10" />
                      </svg>
                    </span>
                  </button>
                  <div className={cn("grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 pl-12 md:grid-cols-2 md:pl-14">
                        <p className="text-ink-soft">{item.desc}</p>
                        <div>
                          <p className="eyebrow !text-[0.6rem]">{s.includes}</p>
                          <ul className="mt-3 space-y-2 text-sm">
                            {item.list.map((li) => (
                              <li key={li} className="flex gap-2.5">
                                <span className="mt-[0.6em] h-1 w-1 shrink-0 rotate-45 bg-gold" />
                                <span>{li}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5 flex flex-wrap items-center gap-4">
                            <span className="h-display text-xl italic text-gold-deep">{s.price}</span>
                            <a href="#booking" className="link-u text-xs font-medium uppercase tracking-[0.2em]">
                              {s.ask} →
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
