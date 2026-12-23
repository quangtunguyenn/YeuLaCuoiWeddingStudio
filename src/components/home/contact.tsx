"use client";

import { useState, type CSSProperties } from "react";
import { CONTACT, type Dict } from "@/content/site";
import { SplitWords } from "@/components/motion/split-words";
import { SocialIcon } from "@/components/layout/floating-actions";
import { cn } from "@/lib/utils";

/** Liên hệ — bản đồ tới studio (số 7) và phim trường (số 41), chuyển tab. */
export function Contact({ t }: { t: Dict }) {
  const c = t.contact;
  const [tab, setTab] = useState(0);
  const loc = CONTACT.locations[tab];
  return (
    <section id="contact" className="section relative">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal="fade">{c.eyebrow}</p>
          <h2 className="h-display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)]">
            <SplitWords text={c.title} />
          </h2>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {CONTACT.locations.map((l, i) => (
              <li key={l.key}>
                <button
                  type="button"
                  onClick={() => setTab(i)}
                  aria-pressed={tab === i}
                  className="group flex w-full items-start gap-5 py-5 text-left"
                  data-reveal="up"
                  style={{ "--d": `${i * 90}ms` } as CSSProperties}
                >
                  <span className={cn("tabular mt-1 text-xs transition-colors", tab === i ? "text-gold-deep" : "text-ink-soft")}>0{i + 1}</span>
                  <span className="flex-1">
                    <span className={cn("h-display block text-[1.9rem] transition-colors", tab === i ? "text-ink" : "text-ink/50 group-hover:text-ink")}>
                      {i === 0 ? c.studio : c.set}
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">{l.address}</span>
                  </span>
                  <span className={cn("mt-2 h-2.5 w-2.5 rounded-full transition-colors", tab === i ? "bg-gold" : "bg-line")} />
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-2 text-sm text-ink" data-reveal="fade">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            {c.store}
          </p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2" data-reveal="up">
            <div>
              <p className="eyebrow !text-[0.6rem]">{c.phone}</p>
              <a href={CONTACT.phoneHref} className="h-display tabular mt-2 block text-[2rem] transition-colors hover:text-gold-deep">
                {CONTACT.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="eyebrow !text-[0.6rem]">{c.social}</p>
              <div className="mt-3 flex gap-2.5">
                {(["zalo", "messenger", "facebook"] as const).map((k) => (
                  <a
                    key={k}
                    href={k === "zalo" ? CONTACT.zaloHref : k === "messenger" ? CONTACT.messengerHref : CONTACT.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.float[k]}
                    className="block h-11 w-11 transition-transform hover:-translate-y-1"
                  >
                    <SocialIcon kind={k} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal="wipe">
          <div className="relative h-[380px] overflow-hidden bg-sand sm:h-[460px] lg:h-full lg:min-h-[560px]">
            <iframe
              key={loc.key}
              title={`${tab === 0 ? c.studio : c.set} — ${loc.address}`}
              src={loc.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.35] sepia-[0.15]"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 bg-ivory/95 p-4 shadow-lg backdrop-blur sm:left-auto sm:max-w-sm">
              <div className="min-w-0">
                <p className="text-[0.62rem] uppercase tracking-[0.22em] text-gold-deep">{tab === 0 ? c.studio : c.set}</p>
                <p className="text-sm">{loc.address}</p>
              </div>
              <div className="flex gap-2">
                <a href={loc.directions} target="_blank" rel="noopener noreferrer" className="btn btn-dark !px-4 !py-2.5 !text-[0.65rem]">
                  {c.directions}
                </a>
              </div>
            </div>
          </div>
          <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-xs uppercase tracking-[0.2em] text-ink-soft">
            {c.openMaps} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
