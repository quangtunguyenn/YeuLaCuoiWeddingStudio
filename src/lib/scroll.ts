import type Lenis from "lenis";

type WithLenis = Window & { __lenis?: Lenis };

export function registerLenis(lenis: Lenis | undefined) {
  (window as WithLenis).__lenis = lenis;
}

/** Dựng hết các section đang tạm hoãn (content-visibility) để tính đúng vị trí trước khi nhảy tới neo. */
export function renderAllSections() {
  const html = document.documentElement;
  if (html.classList.contains("cv-off")) return;
  html.classList.add("cv-off");
  void document.body.offsetHeight; // ép layout ngay
}

/** Cuộn mượt tới một section (qua Lenis nếu có), chừa chỗ cho header. */
export function scrollToId(id: string) {
  renderAllSections();
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as WithLenis).__lenis;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(el, { offset: -64, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
