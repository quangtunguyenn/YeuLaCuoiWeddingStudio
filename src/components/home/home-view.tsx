"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { DICTS } from "@/content/site";
import { syncStoredLang, useLang } from "@/components/i18n/lang-store";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { MotionRoot } from "@/components/motion/motion-root";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { CursorLabel } from "@/components/motion/cursor-label";
import { Preloader } from "./preloader";
import { Hero } from "./hero";
import { Stats } from "./stats";
import { About } from "./about";
import { Concepts } from "./concepts";
import { Moment } from "./moment";
import { Services } from "./services";
import { Deliverables } from "./deliverables";
import { Albums } from "./albums";
import { Wardrobe } from "./wardrobe";
import { Why } from "./why";
import { Stories } from "./stories";
import { Booking } from "./booking";
import { Contact } from "./contact";

/**
 * Ranh giới Suspense cho từng section dưới màn đầu: React 19 hydrate từng phần thành các tác vụ nhỏ,
 * nhường luồng chính giữa chừng (giảm Total Blocking Time). Không thêm thẻ DOM nào.
 */
function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

/** Landing page một trang — nội dung đổi tại chỗ theo ngôn ngữ (VI/EN). */
export function HomeView({ year }: { year: number }) {
  const lang = useLang();
  const t = DICTS[lang];

  useEffect(() => {
    syncStoredLang();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t]);

  return (
    <div id="top">
      <Preloader />
      <MotionRoot />
      <SmoothScroll />
      <CursorLabel />
      <div className="page-progress" aria-hidden="true" />
      <SiteHeader t={t} lang={lang} />
      <main className="lang-fade">
        <Hero t={t} />
        <Stats t={t} />
        <Lazy><Moment t={t} /></Lazy>
        <Lazy><About t={t} /></Lazy>
        <Lazy><Concepts t={t} /></Lazy>
        <Lazy><Services t={t} /></Lazy>
        <Lazy><Deliverables t={t} /></Lazy>
        <Lazy><Albums t={t} lang={lang} /></Lazy>
        <Lazy><Wardrobe t={t} /></Lazy>
        <Lazy><Why t={t} /></Lazy>
        <Lazy><Stories t={t} /></Lazy>
        <Lazy><Booking t={t} /></Lazy>
        <Lazy><Contact t={t} /></Lazy>
      </main>
      <Lazy><SiteFooter t={t} year={year} /></Lazy>
      <FloatingActions t={t} />
    </div>
  );
}
