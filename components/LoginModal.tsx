"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useEffect, useState } from "react";
import { DEMO_LOGIN_PASSWORD, DEMO_LOGIN_PHONE } from "@/lib/auth/demoCredentials";
import { Eye, EyeOff, Lock, RefreshCw, Smartphone } from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import {
  isThaiMobilePhone,
  PASSWORD_MAX_LENGTH,
  PHONE_DIGIT_LENGTH,
  sanitizePassword,
  sanitizePhone,
} from "@/lib/fieldInput";
import { useT } from "@/lib/i18n/I18nProvider";
import { useToast } from "@/context/ToastContext";
import { CosmicLogo } from "@/components/brand/CosmicLogo";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  onSwitchToLogin?: () => void;
  variant?: "login" | "register";
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  onSwitchToLogin,
  variant = "login",
}) => {
  const t = useT("auth");
  const { login } = useAuth();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState(DEMO_LOGIN_PHONE);
  const [password, setPassword] = useState(DEMO_LOGIN_PASSWORD);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const presence = usePresence(isOpen);

  /** เปิด modal แล้วเติมบัญชีเดโม (lib/auth/demoCredentials.ts) */
  useEffect(() => {
    if (!isOpen) return;
    setPhone(DEMO_LOGIN_PHONE);
    setPassword(DEMO_LOGIN_PASSWORD);
  }, [isOpen]);
  if (!presence.render) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedPhone = sanitizePhone(phone);
    if (!isThaiMobilePhone(normalizedPhone)) {
      showToast(t("validation.phone"), "error");
      return;
    }
    if (!password) {
      showToast(t("validation.passwordRequired"), "error");
      return;
    }
    setIsSubmitting(true);
    const result = await login({ phone: normalizedPhone, password });
    setIsSubmitting(false);
    if (!result.ok) {
      showToast(result.error ?? t("loginSheet.failed"), "error");
      return;
    }
    showToast(t("loginSheet.success"), "success");
    setPhone(DEMO_LOGIN_PHONE);
    setPassword(DEMO_LOGIN_PASSWORD);
    onClose();
  };

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[105] flex items-end justify-center bg-black/80 animate-fade-in md:items-center md:p-4">
      <div className="m-dialog-panel relative w-full max-w-[440px] border-0 rounded-t-[24px] md:rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.85)] px-5 pb-6 pt-14 sm:px-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Center Logo */}
        <div className="mb-5 text-center">
          <CosmicLogo size="hero" className="mx-auto max-w-[10rem] object-center" />
                  </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username / Phone Field */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              {t("fields.phone")}
            </label>
            <div className="flex items-center gap-2.5 h-12 px-3.5 bg-[var(--bg-app)] border-0 rounded-2xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <Smartphone className="h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={t("fields.phonePlaceholder")}
                value={phone}
                maxLength={PHONE_DIGIT_LENGTH}
                onChange={(e) => setPhone(sanitizePhone(e.target.value))}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              {t("fields.password")}
            </label>
            <div className="flex items-center gap-2.5 h-12 px-3.5 bg-[var(--bg-app)] border-0 rounded-2xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <Lock className="h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={t("fields.passwordPlaceholder")}
                autoComplete="current-password"
                value={password}
                maxLength={PASSWORD_MAX_LENGTH}
                onChange={(e) => setPassword(sanitizePassword(e.target.value))}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm ml-2"
              >
                {showPassword ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Login Submit Button (button-dark-purple primary style) */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="button-dark-purple w-full h-12 !rounded-full mt-2 text-sm cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{isSubmitting ? t("loginSheet.submitting") : t("login")}</span>
          </button>

        </form>

        {/* Modal Footer */}
        <div className="mt-5 text-center text-xs text-zinc-400">
          <span>{t("loginSheet.noAccount")} </span>
          <button
            type="button"
            onClick={() => onSwitchToRegister()}
            className="font-bold text-zinc-400 hover:text-white hover:underline cursor-pointer"
          >
            {t("signUp")}
          </button>
        </div>

      </div>
    </div>
  );
};
