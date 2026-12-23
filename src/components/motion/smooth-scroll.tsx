"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { registerLenis, renderAllSections } from "@/lib/scroll";

/**
 * Cuộn mượt có quán tính (Lenis) — vẫn là cuộn gốc của trình duyệt nên sticky, IntersectionObserver
 * và MotionRoot hoạt động bình thường. Tự dừng khi <html> bị overflow:hidden (menu, lightbox).
 */
export function SmoothScroll() {
  useEffect(() => {
    // Điện thoại/máy tính bảng: cuộn gốc của hệ điều hành đã mượt → bỏ Lenis cho nhẹ
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
      respectReducedMotion: false,
      anchors: { offset: -64 },
    });
    registerLenis(lenis);
    // Bấm link neo (#albums…): dựng hết section trước (pha capture, chạy trước Lenis) để cuộn tới đúng chỗ
    const onAnchor = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("a[href^=\"#\"]")) renderAllSections();
    };
    document.addEventListener("click", onAnchor, true);
    return () => {
      document.removeEventListener("click", onAnchor, true);
      registerLenis(undefined);
      lenis.destroy();
    };
  }, []);
  return null;
}
