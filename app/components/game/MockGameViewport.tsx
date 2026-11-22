"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import { useDraggableFloat } from "@/app/hooks/useDraggableFloat";

/** ตำแหน่งปุ่มเต็มจอที่ผู้ใช้ลากไปวาง (จำข้ามเกม/ข้ามรอบ) */
const FULLSCREEN_BUTTON_POSITION_KEY = "cm:game-fullscreen-button-position";
import { useT } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";

interface MockGameViewportProps {
  gameId: string;
  title: string;
  provider?: string;
  /** URL เกมจริงจาก API — มีค่า = แสดงใน iframe แทนพื้นที่ mock */
  launchUrl?: string | null;
  className?: string;
}

/** Fullscreen API ที่เบราว์เซอร์นี้ใช้ได้ (รวมแบบ webkit) — iPhone Safari ไม่มีให้ element ทั่วไป */
type FullscreenCapableElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};
type FullscreenCapableDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

function nativeFullscreenElement(): Element | null {
  const doc = document as FullscreenCapableDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

/**
 * พื้นที่ mock เกมกลางจอ (หน้า /play/[gameId]) — พฤติกรรมเหมือน glass
 * ปุ่มเต็มจอ: Fullscreen API ก่อน · ไม่รองรับ/ถูกปฏิเสธ → โหมดเต็มจอแบบ CSS (fixed คลุม viewport + ซ่อน chrome) · ออกด้วยปุ่มเดิมหรือ Esc
 */
export function MockGameViewport({ gameId, title, provider, launchUrl, className }: MockGameViewportProps) {
  const t = useT("games");
  const rootRef = useRef<HTMLElement>(null);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const isFullscreen = isNativeFullscreen || isPseudoFullscreen;

  useEffect(() => {
    const onChange = () => setIsNativeFullscreen(nativeFullscreenElement() === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  /** โหมดเต็มจอ: ล็อก scroll + ซ่อน header/bottom nav (html.is-game-fullscreen) */
  useEffect(() => {
    const root = document.documentElement;
    const active = isPseudoFullscreen || isNativeFullscreen;
    root.classList.toggle("is-game-fullscreen", active);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isPseudoFullscreen) setIsPseudoFullscreen(false);
    };
    if (active) window.addEventListener("keydown", onKeyDown);
    return () => {
      root.classList.remove("is-game-fullscreen");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPseudoFullscreen, isNativeFullscreen]);

  const toggleFullscreen = useCallback(async () => {
    const el = rootRef.current as FullscreenCapableElement | null;
    if (!el) return;

    if (isPseudoFullscreen) {
      setIsPseudoFullscreen(false);
      return;
    }
    if (nativeFullscreenElement() === el) {
      const doc = document as FullscreenCapableDocument;
      try {
        await (doc.exitFullscreen?.() ?? doc.webkitExitFullscreen?.());
      } catch {
        /* ปล่อยให้ผู้ใช้ออกด้วยท่าทางของเบราว์เซอร์ */
      }
      return;
    }

    const request = el.requestFullscreen?.bind(el) ?? el.webkitRequestFullscreen?.bind(el);
    if (request) {
      try {
        await request();
        if (nativeFullscreenElement() === el) return;
      } catch {
        /* ถูกปฏิเสธ — ใช้แบบ CSS */
      }
    }
    setIsPseudoFullscreen(true);
  }, [isPseudoFullscreen]);

  const Icon = isFullscreen ? Minimize2 : Maximize2;
  /** ปุ่มเต็มจอลากไปวางตรงไหนของจอก็ได้ — กดเฉย ๆ ยังสลับโหมดตามปกติ */
  const fullscreenButton = useDraggableFloat(FULLSCREEN_BUTTON_POSITION_KEY);

  return (
    <section
      ref={rootRef}
      className={cn("mock-game-viewport", isPseudoFullscreen && "is-pseudo-fullscreen", className)}
      aria-label={t("play.playingAriaLabel", { title })}
    >
      <button
        ref={fullscreenButton.ref}
        type="button"
        className="mock-game-viewport__fullscreen"
        style={fullscreenButton.style}
        {...fullscreenButton.handlers}
        onClick={() => void toggleFullscreen()}
        aria-label={isFullscreen ? t("play.exitFullscreen") : t("play.fullscreen")}
        aria-pressed={isFullscreen}
      >
        <Icon className="h-4 w-4" aria-hidden />
      </button>

      {launchUrl ? (
        <iframe
          src={launchUrl}
          title={title}
          className="mock-game-viewport__frame h-full w-full border-0"
          allow="fullscreen; autoplay"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      ) : (
        <div className="mock-game-viewport__frame">
          <p className="mock-game-viewport__badge">MOCK</p>
          <h2 className="mock-game-viewport__title">{title}</h2>
          {provider ? <p className="mock-game-viewport__meta">{provider}</p> : null}
          <p className="mock-game-viewport__hint">{t("play.iframePlaceholder")}</p>
          <p className="mock-game-viewport__id">gameId: {gameId}</p>
        </div>
      )}
    </section>
  );
}
