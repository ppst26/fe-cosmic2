"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { HERO_CAROUSEL_AUTOPLAY_MS, useCarouselAutoplay } from "@/app/hooks/useCarouselAutoplay";

/**
 * สร้างรายการสไลด์พร้อม clone หัว–ท้ายสำหรับ infinite horizontal scroll
 */
export function buildLoopedTrack<T extends { id: string }>(
  items: readonly T[],
): Array<{ item: T; key: string; isClone: boolean }> {
  if (items.length <= 1) {
    return items.map((item) => ({ item, key: item.id, isClone: false }));
  }
  const last = items[items.length - 1]!;
  const first = items[0]!;
  return [
    { item: last, key: `${last.id}--clone-prev`, isClone: true },
    ...items.map((item) => ({ item, key: item.id, isClone: false })),
    { item: first, key: `${first.id}--clone-next`, isClone: true },
  ];
}

/**
 * carousel แนวนอน infinite + autoplay — HeroSection
 */
export function useInfiniteSnapCarousel(slideCount: number) {
  const loopEnabled = slideCount > 1;
  const trackLength = loopEnabled ? slideCount + 2 : slideCount;

  const rootRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLSpanElement>(null);
  const scrollJumpLockRef = useRef(false);
  const snapRestoreTimerRef = useRef<number | null>(null);
  const scrollAnimRef = useRef<number | null>(null);

  const [trackIndex, setTrackIndex] = useState(loopEnabled ? 1 : 0);

  const logicalIndex = loopEnabled
    ? trackIndex <= 0
      ? slideCount - 1
      : trackIndex >= trackLength - 1
        ? 0
        : trackIndex - 1
    : Math.min(Math.max(trackIndex, 0), slideCount - 1);

  const getSlideStride = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container?.firstElementChild) return 0;
    const first = container.firstElementChild as HTMLElement;
    const second = container.children[1] as HTMLElement | undefined;
    if (second) return second.offsetLeft - first.offsetLeft;
    const styles = getComputedStyle(container);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const getTrackIndexFromScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    const stride = getSlideStride();
    if (!container || stride <= 0) return 0;
    return Math.round(container.scrollLeft / stride);
  }, [getSlideStride]);

  const reconcileLoopScroll = useCallback(() => {
    if (!loopEnabled) return;
    const container = scrollContainerRef.current;
    const stride = getSlideStride();
    if (!container || stride <= 0 || scrollJumpLockRef.current) return;

    const index = getTrackIndexFromScroll();

    if (index <= 0) {
      scrollJumpLockRef.current = true;
      const jumpTo = slideCount;
      container.style.scrollSnapType = "none";
      container.scrollLeft = jumpTo * stride;
      setTrackIndex(jumpTo);
      window.requestAnimationFrame(() => {
        container.style.scrollSnapType = "";
        scrollJumpLockRef.current = false;
      });
      return;
    }

    if (index >= trackLength - 1) {
      scrollJumpLockRef.current = true;
      container.style.scrollSnapType = "none";
      container.scrollLeft = stride;
      setTrackIndex(1);
      window.requestAnimationFrame(() => {
        container.style.scrollSnapType = "";
        scrollJumpLockRef.current = false;
      });
      return;
    }

    setTrackIndex(index);
  }, [getSlideStride, getTrackIndexFromScroll, loopEnabled, slideCount, trackLength]);

  const scrollToTrackIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const container = scrollContainerRef.current;
      const stride = getSlideStride();
      if (!container || stride <= 0) return;
      const clamped = Math.min(Math.max(index, 0), trackLength - 1);
      const left = clamped * stride;

      if (scrollAnimRef.current !== null) {
        window.cancelAnimationFrame(scrollAnimRef.current);
        scrollAnimRef.current = null;
      }
      if (snapRestoreTimerRef.current !== null) {
        window.clearTimeout(snapRestoreTimerRef.current);
      }

      container.style.scrollSnapType = "none";
      container.style.scrollBehavior = "auto";

      const finish = () => {
        reconcileLoopScroll();
        snapRestoreTimerRef.current = window.setTimeout(() => {
          container.style.scrollSnapType = "";
          container.style.scrollBehavior = "";
          snapRestoreTimerRef.current = null;
        }, 40);
      };

      if (behavior === "auto" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(container.scrollLeft - left) < 1) {
        container.scrollLeft = left;
        setTrackIndex(clamped);
        finish();
        return;
      }

      const start = container.scrollLeft;
      const delta = left - start;
      const duration = 420;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const eased = t * t * (3 - 2 * t);
        container.scrollLeft = start + delta * eased;
        if (t < 1) {
          scrollAnimRef.current = window.requestAnimationFrame(step);
          return;
        }
        scrollAnimRef.current = null;
        container.scrollLeft = left;
        finish();
      };
      scrollAnimRef.current = window.requestAnimationFrame(step);
    },
    [getSlideStride, reconcileLoopScroll, trackLength],
  );

  const scrollToLogicalIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const target = loopEnabled ? index + 1 : index;
      scrollToTrackIndex(target, behavior);
    },
    [loopEnabled, scrollToTrackIndex],
  );

  const trackIndexRef = useRef(trackIndex);
  useLayoutEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  function step(direction: -1 | 1) {
    scrollToTrackIndex((loopEnabled ? logicalIndex + 1 : logicalIndex) + direction);
  }

  const { pauseFor } = useCarouselAutoplay(
    loopEnabled,
    () => {
      if (!rootRef.current?.contains(document.activeElement)) step(1);
    },
    { rootRef, intervalMs: HERO_CAROUSEL_AUTOPLAY_MS },
  );

  useLayoutEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || trackLength === 0) return;

    container.dataset.ready = "true";
    const initialIndex = loopEnabled ? 1 : 0;
    scrollToTrackIndex(initialIndex, "auto");

    let settleTimer: number | undefined;
    const onScroll = () => {
      const stride = getSlideStride();
      if (stride > 0 && !scrollJumpLockRef.current) {
        const index = getTrackIndexFromScroll();
        const clamped = Math.min(Math.max(index, 0), trackLength - 1);
        setTrackIndex(clamped);
      }
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        reconcileLoopScroll();
      }, 140);
    };

    const pauseFromUser = () => {
      pauseFor(12_000);
      if (scrollAnimRef.current !== null) {
        window.cancelAnimationFrame(scrollAnimRef.current);
        scrollAnimRef.current = null;
        container.style.scrollSnapType = "";
      }
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("pointerdown", pauseFromUser);

    const observer = new ResizeObserver(() => {
      const index = loopEnabled
        ? Math.min(Math.max(trackIndexRef.current, 1), slideCount)
        : getTrackIndexFromScroll();
      scrollToTrackIndex(index, "auto");
    });
    observer.observe(container);

    return () => {
      window.clearTimeout(settleTimer);
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("pointerdown", pauseFromUser);
      observer.disconnect();
      if (scrollAnimRef.current !== null) window.cancelAnimationFrame(scrollAnimRef.current);
      if (snapRestoreTimerRef.current !== null) window.clearTimeout(snapRestoreTimerRef.current);
    };
  }, [
    getSlideStride,
    getTrackIndexFromScroll,
    loopEnabled,
    pauseFor,
    reconcileLoopScroll,
    scrollToTrackIndex,
    slideCount,
    trackLength,
  ]);

  return {
    rootRef,
    scrollContainerRef,
    step,
    logicalIndex,
    loopEnabled,
    pauseFor,
    scrollToLogicalIndex,
  };
}
