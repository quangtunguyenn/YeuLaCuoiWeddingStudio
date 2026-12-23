"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

const REVEAL_SELECTOR = "[data-reveal],[data-split],[data-line],[data-count]";
const CLIP_SELECTOR = '[data-reveal="wipe"],[data-reveal="wipe-x"],[data-reveal="arch"],[data-line]';

/**
 * Các section dưới màn đầu được hydrate trễ (Suspense). Không được sửa DOM của chúng trước khi React
 * hydrate xong, nếu không sẽ lỗi hydration mismatch. React gắn khóa __reactFiber$… lên node khi đã hydrate.
 */
const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Bộ điều phối hiệu ứng cuộn toàn trang (không cần thư viện):
 *  - [data-reveal|split|line]   → gắn data-in khi phần tử vào khung nhìn
 *  - [data-count="116"]          → đếm số từ 0 khi vào khung nhìn
 *  - [data-parallax="0.15"]      → dịch theo tốc độ cuộn
 *  - [data-scrub="exit|pin|view"]→ cập nhật biến CSS --p (0..1) theo vị trí cuộn (scroll-trigger)
 *      exit: 0 khi đỉnh section chạm đỉnh màn hình → 1 khi section cuộn hết
 *      pin : dùng cho section có phần tử sticky — 0..1 trong suốt quãng ghim
 *      view: 0 khi section vừa ló ở đáy màn hình → 1 khi rời khỏi đỉnh
 */
export function MotionRoot() {
  useEffect(() => {
    const waiting = new Map<Element, HTMLElement[]>();

    const runCount = (el: HTMLElement) => {
      const to = parseFloat(el.dataset.count || "0");
      const t0 = performance.now();
      const dur = 1600;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 4);
        el.textContent = String(Math.round(to * eased));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    // phần tử đã vào khung nhìn nhưng React chưa hydrate xong → thử lại sau
    const pending = new Set<HTMLElement>();
    let retry = 0;
    const reveal = (el: HTMLElement) => {
      if (!isHydrated(el)) {
        pending.add(el);
        if (!retry) retry = window.setTimeout(flush, 60);
        return;
      }
      el.setAttribute("data-in", "");
      if (el.hasAttribute("data-count")) runCount(el);
    };
    const flush = () => {
      retry = 0;
      const list = [...pending];
      pending.clear();
      list.forEach((el) => el.isConnected && reveal(el));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          waiting.get(e.target)?.forEach(reveal);
          waiting.delete(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    // Phần tử bị clip-path che kín không "giao" với khung nhìn trong Chrome → quan sát phần tử cha.
    const watch = (el: HTMLElement) => {
      if (el.hasAttribute("data-in")) return;
      const target = el.matches(CLIP_SELECTOR) && el.parentElement ? el.parentElement : el;
      const list = waiting.get(target);
      if (list) {
        if (!list.includes(el)) list.push(el);
      } else {
        waiting.set(target, [el]);
        io.observe(target);
      }
    };
    const observeAll = (root: ParentNode) => root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(watch);
    observeAll(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches(REVEAL_SELECTOR)) watch(n);
            observeAll(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      clearTimeout(retry);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let retry = 0;
    // còn phần tử chưa hydrate → chạy lại tick sau một chút
    const skip = () => {
      if (!retry) retry = window.setTimeout(() => {
        retry = 0;
        onScroll();
      }, 100);
    };
    // parallax chỉ chạy trên máy có chuột (điện thoại bỏ để nhẹ)
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (fine) document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        if (!isHydrated(el)) return skip();
        const speed = parseFloat(el.dataset.parallax || "0.15");
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      });
      // Section ghim [data-pin]: khi đã cuộn qua hết → thu gọn còn 1 màn hình ở trạng thái cuối (data-done),
      // bù lại vị trí cuộn để không bị giật. Cuộn ngược lên sẽ đi qua như section thường, không chạy lại cả chu trình.
      document.querySelectorAll<HTMLElement>("[data-pin]:not([data-done])").forEach((el) => {
        if (el.getBoundingClientRect().bottom > -40) return;
        if (!isHydrated(el)) return skip();
        const before = el.offsetHeight;
        const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
        // vị trí cuộn & đích cuộn (Lenis) trước khi thu gọn
        const y0 = lenis ? lenis.scroll : window.scrollY;
        const dest0 = lenis ? lenis.targetScroll : y0;
        el.setAttribute("data-done", "");
        el.style.setProperty("--p", "1");
        const delta = before - el.offsetHeight;
        if (delta <= 0) return;
        // Vị trí đúng = trước đó trừ phần đã thu. Trình duyệt có thể đã tự bù (scroll anchoring) →
        // chỉ chỉnh khi còn lệch, tránh bù hai lần làm trang nhảy ngược lên.
        const want = Math.max(0, y0 - delta);
        if (lenis) {
          lenis.scrollTo(want, { immediate: true, force: true });
          const dest = Math.max(0, dest0 - delta);
          if (Math.abs(dest - want) > 1) lenis.scrollTo(dest, { force: true });
        } else if (Math.abs(window.scrollY - want) > 1) {
          window.scrollTo({ top: want, behavior: "instant" });
        }
      });
      document.querySelectorAll<HTMLElement>("[data-scrub]:not([data-done])").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        if (!isHydrated(el)) return skip();
        const mode = el.dataset.scrub;
        let p: number;
        if (mode === "pin") p = -r.top / Math.max(1, r.height - vh);
        else if (mode === "view") p = (vh - r.top) / (r.height + vh);
        else p = -r.top / Math.max(1, r.height);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      });
      // tiến trình cuộn toàn trang (thanh vàng trên cùng)
      // ghi vào đúng thanh tiến trình (không ghi lên <html> → tránh tính lại style cả trang mỗi khung hình)
      const max = document.documentElement.scrollHeight - vh;
      document.querySelector<HTMLElement>(".page-progress")?.style.setProperty("--page-p", (max > 0 ? window.scrollY / max : 0).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(retry);
    };
  }, []);

  // Tương tác chuột (chỉ thiết bị có chuột):
  //  - --mx/--my (-1..1, làm mượt) ghi lên [data-mouse-root] (hero) cho các lớp trôi theo chuột
  //  - [data-magnetic]: nút "hút" nhẹ về phía con trỏ
  //  - [data-tilt]: thẻ nghiêng 3D theo vị trí con trỏ
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.querySelector<HTMLElement>("[data-mouse-root]");
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      root?.style.setProperty("--mx", cx.toFixed(4));
      root?.style.setProperty("--my", cy.toFixed(4));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      // chỉ chạy khi hero còn trên màn hình
      if (!raf && root && root.getBoundingClientRect().bottom > 0) raf = requestAnimationFrame(loop);

      const target = e.target instanceof Element ? e.target : null;
      const mag = target?.closest<HTMLElement>("[data-magnetic]");
      document.querySelectorAll<HTMLElement>("[data-magnetic][data-mag-on]").forEach((el) => {
        if (el !== mag) {
          el.removeAttribute("data-mag-on");
          el.style.transform = "";
        }
      });
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mag.setAttribute("data-mag-on", "");
        mag.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.3).toFixed(1)}px, 0)`;
      }

      const tilt = target?.closest<HTMLElement>("[data-tilt]");
      document.querySelectorAll<HTMLElement>("[data-tilt][data-tilt-on]").forEach((el) => {
        if (el !== tilt) {
          el.removeAttribute("data-tilt-on");
          el.style.transform = "";
        }
      });
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.setAttribute("data-tilt-on", "");
        tilt.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`;
        tilt.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
        tilt.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
