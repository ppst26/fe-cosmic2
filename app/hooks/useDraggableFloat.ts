"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

/** ตำแหน่งเป็นสัดส่วน 0–1 ของพื้นที่ว่างบนจอ — ยังอยู่ที่เดิมเมื่อหมุนจอ/เข้า-ออกโหมดเต็มจอ */
interface RatioPosition {
  rx: number;
  ry: number;
}

const DRAG_THRESHOLD_PX = 6;
const EDGE_MARGIN_PX = 4;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

function readStored(key: string): RatioPosition | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RatioPosition>;
    if (typeof parsed.rx !== "number" || typeof parsed.ry !== "number") return null;
    return { rx: clamp(parsed.rx, 0, 1), ry: clamp(parsed.ry, 0, 1) };
  } catch {
    return null;
  }
}

function writeStored(key: string, value: RatioPosition) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* โหมดส่วนตัว/ปิด storage — ตำแหน่งจำเฉพาะรอบนี้ */
  }
}

/**
 * ปุ่มลอยที่ลากไปวางตรงไหนของหน้าจอก็ได้ (เช่น ปุ่ม fullscreen ของเกม)
 * - ลาก = pointer events (เมาส์/นิ้ว) · ขยับเกิน 6px ถึงนับว่าลาก — กดเฉย ๆ ยังเป็นคลิกปกติ · ลากเสร็จไม่ยิง click
 * - ก่อนลากครั้งแรกใช้ตำแหน่งจาก CSS เดิม · พอลากแล้วเป็น position: fixed ในกรอบจอ (ไม่หลุดขอบ)
 * - จำตำแหน่งใน localStorage (storageKey) เป็นสัดส่วน — กลับมาเปิดใหม่อยู่ที่เดิม
 * ต้องมีปุ่มกด/คีย์บอร์ดตามปกติ — ฮุกนี้ไม่ได้ปิดการใช้งานด้วยคีย์บอร์ด
 */
export function useDraggableFloat<T extends HTMLElement = HTMLButtonElement>(storageKey: string) {
  const ref = useRef<T>(null);
  const [placement, setPlacement] = useState<{ left: number; top: number } | null>(null);
  const ratioRef = useRef<RatioPosition | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const toPixels = useCallback((ratio: RatioPosition) => {
    const el = ref.current;
    if (!el) return null;
    const maxLeft = window.innerWidth - el.offsetWidth - EDGE_MARGIN_PX;
    const maxTop = window.innerHeight - el.offsetHeight - EDGE_MARGIN_PX;
    return {
      left: clamp(EDGE_MARGIN_PX + ratio.rx * (maxLeft - EDGE_MARGIN_PX), EDGE_MARGIN_PX, maxLeft),
      top: clamp(EDGE_MARGIN_PX + ratio.ry * (maxTop - EDGE_MARGIN_PX), EDGE_MARGIN_PX, maxTop),
    };
  }, []);

  // โหลดตำแหน่งที่จำไว้หลัง mount (กัน hydration mismatch) + คำนวณใหม่เมื่อขนาดจอเปลี่ยน
  useEffect(() => {
    const stored = readStored(storageKey);
    if (stored) {
      ratioRef.current = stored;
      setPlacement(toPixels(stored));
    }
    const onResize = () => {
      if (ratioRef.current) setPlacement(toPixels(ratioRef.current));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [storageKey, toPixels]);

  const onPointerDown = useCallback((event: ReactPointerEvent<T>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false,
    };
    // จับ pointer ตั้งแต่กดลง — ลากเร็วจนนิ้ว/เมาส์หลุดจากปุ่มก็ยังได้ event ต่อ · click หลังปล่อยยังตกที่ปุ่มตามปกติ
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      /* browser ไม่รองรับ capture — ลากได้เท่าที่ pointer ยังอยู่บนปุ่ม */
    }
  }, []);

  const onPointerMove = useCallback((event: ReactPointerEvent<T>) => {
    const drag = dragRef.current;
    const el = ref.current;
    if (!drag || !el || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
    }
    setPlacement({
      left: clamp(drag.originLeft + dx, EDGE_MARGIN_PX, window.innerWidth - el.offsetWidth - EDGE_MARGIN_PX),
      top: clamp(drag.originTop + dy, EDGE_MARGIN_PX, window.innerHeight - el.offsetHeight - EDGE_MARGIN_PX),
    });
  }, []);

  const finishDrag = useCallback(
    (event: ReactPointerEvent<T>) => {
      const drag = dragRef.current;
      const el = ref.current;
      dragRef.current = null;
      if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      if (!drag || !el || !drag.moved) return;
      suppressClickRef.current = true; // ลากเสร็จ browser ยิง click ตามมา — กลืนทิ้ง
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
      const rect = el.getBoundingClientRect();
      const freeX = window.innerWidth - el.offsetWidth - 2 * EDGE_MARGIN_PX;
      const freeY = window.innerHeight - el.offsetHeight - 2 * EDGE_MARGIN_PX;
      const ratio: RatioPosition = {
        rx: freeX > 0 ? clamp((rect.left - EDGE_MARGIN_PX) / freeX, 0, 1) : 0,
        ry: freeY > 0 ? clamp((rect.top - EDGE_MARGIN_PX) / freeY, 0, 1) : 0,
      };
      ratioRef.current = ratio;
      writeStored(storageKey, ratio);
    },
    [storageKey],
  );

  const onClickCapture = useCallback((event: React.MouseEvent<T>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  const style: CSSProperties = {
    touchAction: "none",
    ...(placement
      ? { position: "fixed", left: placement.left, top: placement.top, right: "auto", bottom: "auto" }
      : null),
  };

  return {
    ref,
    style,
    isMoved: placement !== null,
    handlers: { onPointerDown, onPointerMove, onPointerUp: finishDrag, onPointerCancel: finishDrag, onClickCapture },
  };
}
