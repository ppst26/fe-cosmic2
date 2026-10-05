"use client";

import React from "react";
import { LoginModal } from "@/components/LoginModal";
import { SignUpModal } from "@/components/auth/SignUpModal";
import { useAuthUI } from "@/context/AuthUIContext";

/**
 * Login / สมัคร — เปิดจาก useAuthUI() ทั่วแอป
 */
export function GlobalAuthOverlays() {
  const { mode, closeAuth, switchToRegister, switchToLogin } = useAuthUI();

  return (
    <>
      <LoginModal
        isOpen={mode === "login"}
        onClose={closeAuth}
        onSwitchToRegister={switchToRegister}
        onSwitchToLogin={switchToLogin}
        variant="login"
      />
      <SignUpModal
        isOpen={mode === "register"}
        onClose={closeAuth}
        onLoginClick={switchToLogin}
      />
    </>
  );
}
