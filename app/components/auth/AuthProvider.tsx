"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { LoginRequestBody, RegisterRequestBody, SessionUser } from "@/app/types/auth";
import { fetchSession, loginUser, logoutUser, registerUser } from "@/lib/auth/client";
import { useOverlayLayer } from "@/app/hooks/useOverlayLayer";
import { UNAUTHORIZED_EVENT } from "@/lib/api/http";
import { NavigationGuardContext, type CanNavigate } from "@/lib/auth/navGuard";
import { isProtectedPath } from "@/lib/auth/protectedPaths";
import { useRouter } from "@/lib/i18n/navigation";
import { useApiErrorText } from "@/app/hooks/useApiErrorText";
import { useT } from "@/lib/i18n/I18nProvider";

interface AuthContextValue {
  user: SessionUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isProfileOpen: boolean;
  openProfile: () => void;
  closeProfile: () => void;
  register: (body: RegisterRequestBody) => Promise<{ ok: boolean; error?: string }>;
  login: (body: LoginRequestBody) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Provider สถานะล็อกอิน — ครอบ layout หลัก
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const t = useT("auth");
  const apiErrorText = useApiErrorText();
  const {
    isOpen: isProfileOpen,
    open: openProfile,
    close: closeProfile,
  } = useOverlayLayer("profile");

  const { open: openLogin, isOpen: isLoginOpen } = useOverlayLayer("login");
  const { isOpen: isSignUpOpen } = useOverlayLayer("signup");
  const router = useRouter();
  const pendingHrefRef = useRef<string | null>(null);
  const guardStateRef = useRef({ authed: false, loading: true, openLogin });
  useEffect(() => {
    guardStateRef.current = { authed: Boolean(user), loading: isLoading, openLogin };
  });

  /**
   * กดลิงก์/router.push ไปหน้าที่ต้องล็อกอิน (lib/auth/protectedPaths.ts) โดยยังไม่ล็อกอิน
   * → จำปลายทาง · เปิด login sheet ทันที · ไม่เปลี่ยนหน้า (ฟังก์ชันนี้คงที่ ไม่ทำให้ consumer render ซ้ำ)
   */
  const canNavigate = useCallback<CanNavigate>((path, href) => {
    if (!isProtectedPath(path)) return true;
    const state = guardStateRef.current;
    if (state.loading) return false;
    if (state.authed) return true;
    pendingHrefRef.current = href;
    state.openLogin();
    return false;
  }, []);

  // ล็อกอินสำเร็จและปิด sheet แล้ว → พาไปหน้าที่ผู้ใช้ตั้งใจจะเข้า · ปิด sheet โดยไม่ล็อกอิน → ทิ้งปลายทางที่จำไว้
  useEffect(() => {
    if (isLoginOpen || isSignUpOpen) return;
    const href = pendingHrefRef.current;
    if (!href) return;
    pendingHrefRef.current = null;
    if (user) router.push(href);
  }, [isLoginOpen, isSignUpOpen, user, router]);

  const refreshSession = useCallback(async () => {
    const sessionUser = await fetchSession();
    setUser(sessionUser);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const sessionUser = await fetchSession();
        if (active) setUser(sessionUser);
      } finally {
        if (active) setIsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // action ได้ 401 (session หมดอายุ) → ล้าง user ในเครื่อง + เปิด login sheet — ดู lib/api/http.ts UNAUTHORIZED_EVENT
  useEffect(() => {
    const onUnauthorized = () => {
      setUser(null);
      openLogin();
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [openLogin]);

  const register = useCallback(async (body: RegisterRequestBody) => {
    const result = await registerUser(body);
    if (result.ok && result.user) {
      setUser(result.user);
      return { ok: true };
    }
    return { ok: false, error: apiErrorText(result.error) ?? t("signUpSheet.failed") };
  }, [apiErrorText, t]);

  const login = useCallback(async (body: LoginRequestBody) => {
    const result = await loginUser(body);
    if (result.ok && result.user) {
      setUser(result.user);
      return { ok: true };
    }
    return { ok: false, error: apiErrorText(result.error) ?? t("loginSheet.failed") };
  }, [apiErrorText, t]);

  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
    closeProfile();
  }, [closeProfile]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      isProfileOpen,
      openProfile,
      closeProfile,
      register,
      login,
      logout,
      refreshSession,
    }),
    [user, isLoading, isProfileOpen, openProfile, closeProfile, register, login, logout, refreshSession],
  );

  return (
    <AuthContext.Provider value={value}>
      <NavigationGuardContext.Provider value={canNavigate}>{children}</NavigationGuardContext.Provider>
    </AuthContext.Provider>
  );
}

/**
 * อ่านสถานะ auth — ต้องอยู่ภายใต้ AuthProvider
 */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth ต้องใช้ภายใน AuthProvider");
  }
  return ctx;
}

interface AuthGateProps {
  children: React.ReactNode;
  /** แสดงเมื่อยังไม่ล็อกอิน */
  fallback?: React.ReactNode;
}

/**
 * แสดง children เฉพาะเมื่อล็อกอินแล้ว — ใช้ซ่อนข้อมูลที่ต้องมีบัญชี
 */
export function AuthGate({ children, fallback = null }: AuthGateProps) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <>{fallback}</>;
  return <>{children}</>;
}
