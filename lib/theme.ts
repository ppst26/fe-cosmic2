"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_THEME, LIGHT_THEME_KEYS, THEME_KEYS, THEME_STORAGE_KEY } from "@/lib/themes";

const THEME_EVENT = "cosmic-theme-change";

function readTheme(): string {
  const key = document.documentElement.dataset.theme;
  return key && THEME_KEYS.includes(key) ? key : DEFAULT_THEME;
}

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** ตั้ง <html data-theme> + จำใน localStorage (key เดียวกับ demo-legend-pro: themeColor) */
export function setTheme(key: string) {
  if (!THEME_KEYS.includes(key)) return;
  document.documentElement.dataset.theme = key;
  document.documentElement.dataset.mode = LIGHT_THEME_KEYS.includes(key) ? "light" : "dark";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, key);
  } catch {
    /* private mode / storage ปิด — ใช้ได้เฉพาะ session นี้ */
  }
  syncThemeColorMeta();
  window.dispatchEvent(new Event(THEME_EVENT));
}

/** ให้แถบ browser บนมือถือ (meta theme-color) ตรงกับพื้นหลังของธีมที่เลือก */
function syncThemeColorMeta() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg-app").trim();
  if (!bg) return;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", bg));
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  const select = useCallback((key: string) => setTheme(key), []);
  return { theme, setTheme: select };
}
