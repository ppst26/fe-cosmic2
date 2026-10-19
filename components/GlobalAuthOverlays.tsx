"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useEverOpen } from "@/lib/useEverOpen";
import { useAuthUI } from "@/context/AuthUIContext";

/** โหลด chunk ตอนเปิดครั้งแรกเท่านั้น — ผู้ใช้ส่วนใหญ่ไม่เปิดทั้งสองโมดัลในทุกหน้า */
const LoginModal = dynamic(() => import("@/components/LoginModal").then((m) => m.LoginModal));
const SignUpModal = dynamic(() => import("@/components/auth/SignUpModal").then((m) => m.SignUpModal));

/**
 * Login / สมัคร — เปิดจาก useAuthUI() ทั่วแอป
 */
export function GlobalAuthOverlays() {
  const { mode, closeAuth, switchToRegister, switchToLogin } = useAuthUI();
  const loginMounted = useEverOpen(mode === "login");
  const signUpMounted = useEverOpen(mode === "register");

  return (
    <>
      {loginMounted ? (
      <LoginModal
        isOpen={mode === "login"}
        onClose={closeAuth}
        onSwitchToRegister={switchToRegister}
        onSwitchToLogin={switchToLogin}
        variant="login"
      />
      ) : null}
      {signUpMounted ? (
      <SignUpModal
        isOpen={mode === "register"}
        onClose={closeAuth}
        onLoginClick={switchToLogin}
      />
      ) : null}
    </>
  );
}
