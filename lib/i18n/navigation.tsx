"use client";

import NextLink from "next/link";
import { useParams, usePathname as useNextPathname, useRouter as useNextRouter } from "next/navigation";
import { useCallback, useMemo, useRef, type ComponentProps } from "react";
import { isProtectedPath } from "@/lib/auth/protectedPaths";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE_SEC, hasLocale, type Locale } from "./config";
import { splitLocale, withLocale } from "./routing";
import { useNavigationGuard } from "@/lib/auth/navGuard";

/** path (ไม่มี prefix ภาษา · ไม่มี query/hash) ของ href ภายใน — href ภายนอก/ไม่มี path คืน null */
function internalPath(href: string | { pathname?: string | null }): string | null {
  const raw = typeof href === "string" ? href : (href.pathname ?? "");
  if (!raw.startsWith("/") || raw.startsWith("//")) return null;
  return splitLocale(raw.split(/[?#]/)[0] || "/").path;
}

/** ภาษาจาก segment [lang] */
export function useLocale(): Locale {
  const params = useParams<{ lang?: string }>();
  return hasLocale(params?.lang) ? params.lang : DEFAULT_LOCALE;
}

/** pathname ที่ตัด prefix ภาษาแล้ว — logic เทียบ path เดิมใช้ต่อได้ทันที */
export function usePathname(): string {
  return splitLocale(useNextPathname() ?? "/").path;
}

type NextRouter = ReturnType<typeof useNextRouter>;

/** router ที่เติม prefix ภาษาให้ push / replace / prefetch */
export function useRouter() {
  const router = useNextRouter();
  const locale = useLocale();
  const canNavigate = useNavigationGuard();
  return useMemo(
    () => ({
      back: router.back,
      forward: router.forward,
      refresh: router.refresh,
      /** ไปหน้าที่ต้องล็อกอินโดยยังไม่ล็อกอิน → เปิด login แทน (replace ไม่ถูกตรวจ — ใช้เปิด ?layer= และ redirect ของหน้า) */
      push: (href: string, options?: Parameters<NextRouter["push"]>[1]) => {
        const path = internalPath(href);
        if (path && !canNavigate(path, href)) return;
        router.push(withLocale(href, locale), options);
      },
      replace: (href: string, options?: Parameters<NextRouter["replace"]>[1]) =>
        router.replace(withLocale(href, locale), options),
      prefetch: (href: string, options?: Parameters<NextRouter["prefetch"]>[1]) =>
        router.prefetch(withLocale(href, locale), options),
    }),
    [router, locale, canNavigate],
  );
}

type LinkProps = ComponentProps<typeof NextLink>;

/** next/link ที่เติม prefix ภาษา — ใช้แทนแบบ drop-in (default export เหมือน next/link) */
export default function Link({ href, onClick, prefetch, onMouseEnter, onFocus, ...props }: LinkProps) {
  const locale = useLocale();
  const canNavigate = useNavigationGuard();
  const router = useNextRouter();
  const warmedHref = useRef<string | null>(null);
  const handleClick: LinkProps["onClick"] = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // คลิกปกติเท่านั้น — เปิดแท็บใหม่ (ctrl/⌘/shift/คลิกกลาง) ปล่อยให้ proxy.ts กันหน้าที่ต้อง login
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const path = internalPath(href);
    if (path && !canNavigate(path, typeof href === "string" ? href : (href.pathname ?? path))) event.preventDefault();
  };
  const localized =
    typeof href === "string"
      ? withLocale(href, locale)
      : href.pathname
        ? { ...href, pathname: withLocale(href.pathname, locale) }
        : href;
  const warmOnIntent = () => {
    // Long grids must not prefetch dozens of routes just because they enter the viewport.
    // Explicit prefetch props retain Next's semantics; guarded pages wait for navigation.
    if (prefetch !== undefined || typeof localized !== "string") return;
    const path = internalPath(localized);
    if (!path || isProtectedPath(path) || warmedHref.current === localized) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;
    warmedHref.current = localized;
    router.prefetch(localized);
  };
  return <NextLink href={localized} onClick={handleClick} prefetch={prefetch === undefined ? false : prefetch}
    onMouseEnter={event => { onMouseEnter?.(event); if (!event.defaultPrevented) warmOnIntent(); }}
    onFocus={event => { onFocus?.(event); if (!event.defaultPrevented) warmOnIntent(); }} {...props} />;
}

/**
 * สลับภาษา: ตั้ง cookie + เปลี่ยน prefix · href = path ปลายทาง (ค่าเริ่มต้นคง path/query/hash ปัจจุบัน)
 * root layout เปลี่ยนตาม [lang] จึงเป็นการโหลดหน้าใหม่ทั้งหน้า
 */
export function useSwitchLocale() {
  const router = useNextRouter();
  return useCallback(
    (next: Locale, href?: string) => {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE_SEC}; samesite=lax`;
      const { pathname, search, hash } = window.location;
      router.replace(withLocale(href ?? `${pathname}${search}${hash}`, next), { scroll: false });
    },
    [router],
  );
}
