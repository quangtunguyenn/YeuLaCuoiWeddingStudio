"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/content/site";

/**
 * Ngôn ngữ hiện tại của website (một trang, chuyển VI/EN tại chỗ).
 * Server luôn render tiếng Việt; trình duyệt nhớ lựa chọn trong localStorage.
 */
const KEY = "ylc-lang";
const listeners = new Set<() => void>();

function read(): Lang {
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

let current: Lang | null = null;

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): Lang {
  if (current === null) current = read();
  return current;
}

function getServerSnapshot(): Lang {
  return "vi";
}

export function setLang(lang: Lang) {
  if (lang === current) return;
  const html = document.documentElement;
  // Mờ nhẹ nội dung khi đổi chữ để chuyển ngôn ngữ mượt mà
  html.setAttribute("data-lang-switching", "");
  window.setTimeout(() => {
    current = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {}
    listeners.forEach((l) => l());
    window.setTimeout(() => html.removeAttribute("data-lang-switching"), 60);
  }, 220);
}

/** Gọi một lần sau khi hydrate: áp dụng ngôn ngữ đã lưu (server luôn render tiếng Việt). */
export function syncStoredLang() {
  // Luôn báo cho React: nó so snapshot hiện tại với giá trị đã render từ server và chỉ re-render khi khác.
  current = read();
  listeners.forEach((l) => l());
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
