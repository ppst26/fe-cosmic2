"use client";

import { useEffect, useState } from "react";

/**
 * nav ล่างของแต่ละโปรเจค — ใส่ data-bottom-nav ที่ root ของ nav ใหม่ ๆ (ตัวอื่นเป็น fallback)
 * glass/lotto/cas: [data-bottom-nav] · .lotto-bottom-nav · black-purple: nav[aria-label="เมนูหลัก"]
 */
const BOTTOM_NAV_SELECTOR = '[data-bottom-nav], .lotto-bottom-nav, nav[aria-label="เมนูหลัก"]';

/** ความสูง (px) จากขอบล่างจอถึง "จุดบนสุด" ของ bottom nav ที่แสดงอยู่ — รวมส่วนที่ยื่นขึ้นไป (ติ่ง/ปุ่มกลางนูน) ของบางธีม */
export function measureBottomNavClearance(selector: string = BOTTOM_NAV_SELECTOR): number {
  let top = Number.POSITIVE_INFINITY;
  document.querySelectorAll<HTMLElement>(selector).forEach((nav) => {
    const style = getComputedStyle(nav);
    if (style.display === "none" || style.visibility === "hidden") return;
    const box = nav.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    top = Math.min(top, box.top);
    // ลูกที่ล้นออกนอกกรอบ nav (ปุ่มกลางที่นูนขึ้น) ไม่ถูกนับใน rect ของ nav เอง
    nav.querySelectorAll<HTMLElement>("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.top < top) top = r.top;
    });
  });
  return Number.isFinite(top) ? Math.max(0, Math.ceil(window.innerHeight - top)) : 0;
}

/**
 * ระยะที่ต้องเว้นด้านล่างเพื่อไม่ให้ bottom nav (fixed) บังเนื้อหา — ใช้เป็น padding-bottom ของพื้นที่เกม/iframe
 * วัดจากหน้าจริงเสมอ (ไม่ใช้ค่าคงที่) เพราะแต่ละธีมสูงไม่เท่ากันและบางธีมมีติ่งยื่นขึ้นด้านบน
 * วัดใหม่เมื่อ: ขนาดจอ/หมุนจอ · nav เปลี่ยนขนาด · เปลี่ยนธีม (attribute บน <html>) · โหลดรูป/ฟอนต์เสร็จ
 * desktop (nav ถูกซ่อน) = 0
 */
export function useBottomNavClearance(selector: string = BOTTOM_NAV_SELECTOR): number {
  const [clearance, setClearance] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setClearance(measureBottomNavClearance(selector)));
    };
    update();

    const resize = new ResizeObserver(update);
    const watch = () => {
      resize.disconnect();
      document.querySelectorAll(selector).forEach((nav) => resize.observe(nav));
    };
    watch();

    const mutations = new MutationObserver(() => {
      watch();
      update();
    });
    mutations.observe(document.documentElement, { attributes: true });
    mutations.observe(document.body, { childList: true, subtree: false });

    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    window.addEventListener("load", update);
    void document.fonts?.ready.then(update);
    const settle = window.setTimeout(update, 400);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      resize.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      window.removeEventListener("load", update);
    };
  }, [selector]);

  return clearance;
}
