"use client";

import { useEffect, useRef } from "react";

/**
 * Nhãn tròn bám theo con trỏ khi rê lên phần tử có [data-cursor="Xem"] (album, concept, trang phục).
 * Chỉ bật trên thiết bị có chuột; con trỏ gốc của trình duyệt vẫn giữ nguyên.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const text = el.querySelector("span")!;
    let tx = -200, ty = -200, x = -200, y = -200, raf = 0, shown = false;
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const host = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      if (host) {
        if (text.textContent !== host.dataset.cursor) text.textContent = host.dataset.cursor ?? "";
        if (!shown) {
          // xuất hiện ngay tại con trỏ, không trượt từ chỗ cũ
          x = tx;
          y = ty;
          el.setAttribute("data-on", "");
          shown = true;
        }
      } else if (shown) {
        el.removeAttribute("data-on");
        shown = false;
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      el.removeAttribute("data-on");
      shown = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-label" aria-hidden="true">
      <span />
    </div>
  );
}
