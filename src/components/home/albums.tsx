"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ALBUM_CATEGORIES, type AlbumCategory, type Dict, type Lang } from "@/content/site";
import { ALBUMS, photo, type Album } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";
import { cn } from "@/lib/utils";

/** Thư viện ảnh: lọc theo nhóm, mỗi album là một thẻ ảnh — bấm vào xem đủ bộ. */
export function Albums({ t, lang }: { t: Dict; lang: Lang }) {
  const a = t.albums;
  const [cat, setCat] = useState<AlbumCategory>("all");
  const [open, setOpen] = useState<Album | null>(null);
  const list = cat === "all" ? ALBUMS : ALBUMS.filter((x) => x.category === cat);

  return (
    <section id="albums" className="section relative overflow-x-clip">
      {/* chữ nền khổng lồ */}
      <span
        aria-hidden="true"
        className="h-display pointer-events-none absolute -left-[2vw] top-[clamp(2rem,6vw,5rem)] select-none whitespace-nowrap text-[clamp(6rem,19vw,19rem)] italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(176,141,76,0.28)]"
        data-parallax="-0.08"
      >
        Love stories
      </span>

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow" data-reveal="fade">{a.eyebrow}</p>
            <h2 className="h-display mt-4 max-w-3xl text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.98]">
              <SplitWords text={a.title} />
            </h2>
            <p className="mt-4 text-ink-soft" data-reveal="up">{a.lead}</p>
          </div>
        </div>

        {/* Tabs lọc dạng viên thuốc */}
        <div className="mt-8 md:mt-12" data-reveal="up">
          <div role="tablist" aria-label={a.eyebrow} className="flex flex-wrap items-center gap-2">
            {ALBUM_CATEGORIES.map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={cat === k}
                onClick={() => setCat(k)}
                className={cn(
                  "inline-flex items-center whitespace-nowrap rounded-full border px-3.5 py-2 text-[0.64rem] uppercase tracking-[0.16em] md:px-5 md:py-2.5 md:text-[0.7rem] md:tracking-[0.2em] transition-[background-color,color,border-color] duration-500 md:px-5",
                  cat === k ? "border-ink bg-ink text-ivory" : "border-line text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {a.cats[k]}
              </button>
            ))}
          </div>
        </div>

        <div key={cat} className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 sm:gap-x-8 md:mt-20 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-24 lg:pb-20">
          {list.map((album, i) => (
            <AlbumCard key={album.key} album={album} lang={lang} index={i} label={a.photos} view={a.view} cursor={a.cursor} onOpen={() => setOpen(album)} />
          ))}
        </div>
      </div>

      {open && <Lightbox album={open} lang={lang} t={t} onClose={() => setOpen(null)} />}
    </section>
  );
}

const TILTS = [
  { "--ra": "-2deg", "--rb": "-7deg", "--rc": "5deg" },
  { "--ra": "1.5deg", "--rb": "-4deg", "--rc": "7deg" },
  { "--ra": "-1deg", "--rb": "-6deg", "--rc": "4deg" },
] as Record<string, string>[];

/** Thẻ album "xấp ảnh": polaroid ảnh bìa + 2 ảnh trong album nằm phía sau, xoè ra khi hover. */
function AlbumCard({ album, lang, index, label, view, cursor, onOpen }: { album: Album; lang: Lang; index: number; label: string; view: string; cursor: string; onOpen: () => void }) {
  const [b, c] = album.ids.filter((id) => id !== album.cover);
  const offset = index % 3 === 1 ? "lg:translate-y-20" : "";
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor={cursor}
      className={cn("stack-card group block text-left animate-[card-in_0.9s_var(--ease-out)_both] focus-visible:outline-none", offset)}
      style={{ animationDelay: `${index * 90}ms`, ...TILTS[index % TILTS.length] } as CSSProperties}
    >
      <div className="relative px-[4%] pt-[4%]">
        {[c, b].map(
          (id, k) =>
            id !== undefined && (
              <div
                key={id}
                aria-hidden="true"
                className={cn("absolute inset-x-[4%] top-[4%] bg-white p-[5%] pb-[22%] shadow-[0_18px_30px_-18px_rgba(30,28,26,.45)]", k === 0 ? "stack-c" : "stack-b")}
              >
                <Photo id={id} alt="" sizes="(min-width: 1024px) 26vw, 44vw" className="aspect-[4/5]" />
              </div>
            ),
        )}
        <div className="stack-a relative bg-white p-[5%] pb-0 shadow-[0_30px_50px_-26px_rgba(30,28,26,.6)]">
          <Photo
            id={album.cover}
            alt={album.title[lang]}
            sizes="(min-width: 1024px) 26vw, 44vw"
            className="aspect-[4/5]"
            imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.05]"
          />
          <span className="tabular absolute right-[8%] top-[7%] rounded-full bg-ivory/90 px-2.5 py-1 text-[0.6rem] font-medium text-ink backdrop-blur">
            {album.ids.length} {label}
          </span>
          <div className="flex min-h-[clamp(3rem,6vw,4.8rem)] items-center justify-between gap-2 py-2">
            <span className="font-script line-clamp-2 text-[clamp(1.15rem,2.4vw,2.1rem)] leading-[1.15] text-ink">{album.title[lang]}</span>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 px-[4%]">
        <p className="text-[0.6rem] uppercase tracking-[0.22em] text-ink-soft md:text-[0.66rem]">{album.sub[lang]}</p>
        <span className="hidden items-center gap-2 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.2em] text-ink opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:inline-flex md:-translate-x-2">
          {view} <span aria-hidden="true">→</span>
        </span>
      </div>
    </button>
  );
}

function Lightbox({ album, lang, t, onClose }: { album: Album; lang: Lang; t: Dict; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = album.ids.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);
  const thumbs = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [go, onClose]);

  useEffect(() => {
    thumbs.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [i]);

  const p = photo(album.ids[i]);
  // Render thẳng vào <body>: section cha dùng content-visibility/contain → position:fixed bên trong
  // sẽ bám theo section chứ không theo màn hình (ảnh bị phóng to, header đè lên).
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={album.title[lang]}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/97 text-ivory backdrop-blur-sm animate-[fade-in_0.4s_ease_both]"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
        <div className="min-w-0">
          <p className="truncate text-[0.62rem] uppercase tracking-[0.25em] text-gold-light">{album.sub[lang]}</p>
          <p className="h-display truncate text-2xl md:text-3xl">{album.title[lang]}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="tabular text-sm text-ivory/70">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <button type="button" onClick={onClose} aria-label={t.albums.close} className="relative h-11 w-11 rounded-full border border-white/25 transition-colors hover:bg-white/10" autoFocus>
            <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 rotate-45 bg-ivory" />
            <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -rotate-45 bg-ivory" />
          </button>
        </div>
      </div>

      <div
        className="relative flex-1"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <Image
          key={p.src}
          src={p.src}
          alt={`${album.title[lang]} — ${i + 1}`}
          fill
          sizes="100vw"
          quality={75}
          className="object-contain px-2 animate-[fade-in_0.5s_ease_both] md:px-24"
        />
        <NavBtn side="left" label={t.albums.prev} onClick={() => go(-1)} />
        <NavBtn side="right" label={t.albums.next} onClick={() => go(1)} />
      </div>

      <div ref={thumbs} className="scroll-x flex gap-2 overflow-x-auto px-4 py-3 md:px-8 md:py-4">
        {album.ids.map((id, k) => (
          <button
            key={id}
            data-i={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`${k + 1}`}
            className={cn("relative h-16 w-12 shrink-0 overflow-hidden rounded-[2px] transition-opacity md:h-20 md:w-14", k === i ? "opacity-100 ring-1 ring-gold-light" : "opacity-40 hover:opacity-80")}
          >
            <Photo id={id} alt="" sizes="60px" className="h-full w-full" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}

function NavBtn({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink md:grid",
        side === "left" ? "left-6" : "right-6",
      )}
    >
      <svg viewBox="0 0 16 16" className={cn("h-4 w-4", side === "left" && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <path d="M2 8h12M9 3l5 5-5 5" />
      </svg>
    </button>
  );
}
