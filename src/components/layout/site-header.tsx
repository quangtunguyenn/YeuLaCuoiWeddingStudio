"use client";

import { useEffect, useState } from "react";
import type { Dict, Lang } from "@/content/site";
import { CONTACT } from "@/content/site";
import { setLang } from "@/components/i18n/lang-store";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { scrollToId } from "@/lib/scroll";
import { SocialIcon } from "@/components/layout/floating-actions";

const LINKS = ["about", "concepts", "services", "albums", "wardrobe", "contact"] as const;

export function SiteHeader({ t, lang }: { t: Dict; lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,height] duration-500",
          scrolled ? "bg-ivory/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <a href="#top" className="relative z-10">
            <Logo />
          </a>

          <nav
            aria-label="Chính"
            className="hidden items-center gap-1 rounded-full border border-white/60 bg-white/55 p-1 shadow-[0_8px_30px_-12px_rgba(30,28,26,.25)] backdrop-blur-md xl:flex"
          >
            {LINKS.map((k) => (
              <a key={k} href={`#${k}`} className="rounded-full px-4 py-2 text-[0.8rem] text-ink transition-colors hover:bg-ink hover:text-ivory">
                {t.nav[k]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch lang={lang} />
            <a href="#booking" data-magnetic="" className="btn btn-dark hidden !px-5 !py-3 sm:inline-flex">
              {t.nav.book}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-line bg-white/60 backdrop-blur xl:hidden"
            >
              <span className="h-px w-5 bg-ink" />
              <span className="h-px w-3.5 translate-x-[3px] bg-ink" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu toàn màn hình (mobile / tablet) */}
      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-ink text-ivory transition-[clip-path] duration-700 ease-[var(--ease-io)] xl:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        aria-hidden={!open}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <Logo light />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.nav.close}
            className="relative h-11 w-11 rounded-full border border-white/20"
            tabIndex={open ? 0 : -1}
          >
            <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 rotate-45 bg-ivory" />
            <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -rotate-45 bg-ivory" />
          </button>
        </div>
        <nav className="container-x flex flex-1 flex-col justify-center gap-1" aria-label="Menu">
          {[...LINKS, "booking" as const].map((k, i) => (
            <a
              key={k}
              href={`#${k}`}
              tabIndex={open ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                document.documentElement.style.overflow = "";
                setOpen(false);
                scrollToId(k);
              }}
              className={cn(
                "block border-b border-white/10 py-3 transition-all duration-700",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            >
              <span className="h-display text-[2.4rem] sm:text-5xl">{k === "booking" ? t.nav.book : t.nav[k]}</span>
            </a>
          ))}
        </nav>
        <div
          className={cn(
            "container-x flex items-center justify-between gap-4 pb-[max(2rem,env(safe-area-inset-bottom))] transition-all duration-700",
            open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
          style={{ transitionDelay: open ? "620ms" : "0ms" }}
        >
          <div className="min-w-0">
            <p className="text-[0.6rem] uppercase tracking-[0.3em] text-ivory/50">Hotline</p>
            <a href={CONTACT.phoneHref} tabIndex={open ? 0 : -1} className="h-display tabular mt-1 block text-2xl text-gold-light">
              {CONTACT.phoneDisplay}
            </a>
          </div>
          <div className="flex shrink-0 gap-2.5">
            {(["zalo", "messenger", "facebook"] as const).map((k) => (
              <a
                key={k}
                href={k === "zalo" ? CONTACT.zaloHref : k === "messenger" ? CONTACT.messengerHref : CONTACT.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                aria-label={t.float[k]}
                className="block h-11 w-11 transition-transform hover:-translate-y-1"
              >
                <SocialIcon kind={k} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <div className="flex items-center rounded-full border border-line bg-white/60 p-0.5 text-[0.7rem] font-medium backdrop-blur" role="group" aria-label="Ngôn ngữ / Language">
      {(["vi", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-2.5 py-1.5 uppercase tracking-wider transition-colors",
            lang === l ? "bg-ink text-ivory" : "text-ink-soft hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
