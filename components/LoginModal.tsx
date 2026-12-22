"use client";

import { usePresence } from "@/lib/usePresence";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import React, { useState } from "react";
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
  const feature = usePathname() !== "/";
  const en = useLocale() === "en";
  const [support, setSupport] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const initialPhone = feature ? "" : DEMO_LOGIN_PHONE;
  const initialPassword = feature ? "" : DEMO_LOGIN_PASSWORD;
  const [phone, setPhone] = useState(initialPhone);
  const [password, setPassword] = useState(initialPassword);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const presence = usePresence(isOpen);
  const [previousOpen, setPreviousOpen] = useState(isOpen);
  if (previousOpen !== isOpen) {
    setPreviousOpen(isOpen);
    if (isOpen) {
      setPhone(initialPhone);
      setPassword(initialPassword);
      setSupport(false);
      if (feature) setShowPassword(false);
    }
  }
  const panel = useMemberDialog(feature && isOpen, onClose);
  if (!presence.render || (feature && !isOpen)) return null;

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
    setPhone(initialPhone);
    setPassword(initialPassword);
    onClose();
  };

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[105] flex items-end justify-center bg-black/80 animate-fade-in md:items-center md:p-4">
      <div ref={panel} role={feature ? "dialog" : undefined} aria-modal={feature || undefined} aria-label={feature ? t("login") : undefined} className={feature ? "m-dialog-panel m-sheet-up relative min-h-[min(440px,92dvh)] max-h-[92dvh] w-full max-w-[440px] overflow-y-auto rounded-t-[var(--radius-panel)] px-4 py-5 md:rounded-[var(--radius-panel)] md:p-7" : "m-dialog-panel relative w-full max-w-[440px] border-0 rounded-t-[24px] md:rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.85)] px-5 pb-6 pt-14 sm:px-8"}>
        {/* Close Button */}
        <button
          aria-label={feature ? (en ? "Close login" : "ปิดหน้าเข้าสู่ระบบ") : undefined}
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Center Logo */}
        {feature ? <h2 className="mb-7 text-2xl font-bold">{t("login")}</h2> : <div className="mb-5 text-center">
          <CosmicLogo size="hero" className="mx-auto max-w-[10rem] object-center" />
        </div>}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className={feature ? "space-y-5" : "space-y-4"}>
          {/* Username / Phone Field */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              {t("fields.phone")}
            </label>
            <div className="flex items-center gap-2.5 h-12 px-3.5 bg-[var(--bg-app)] border-0 rounded-2xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <Smartphone className="h-5 w-5 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                aria-label={feature ? t("fields.phone") : undefined}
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
                aria-label={feature ? t("fields.password") : undefined}
                autoComplete="current-password"
                value={password}
                maxLength={PASSWORD_MAX_LENGTH}
                onChange={(e) => setPassword(sanitizePassword(e.target.value))}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                required
              />
              <button
                type="button"
                aria-label={feature ? (showPassword ? (en ? "Hide password" : "ซ่อนรหัสผ่าน") : (en ? "Show password" : "แสดงรหัสผ่าน")) : undefined}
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
            className={feature ? "button-dark-purple mx-auto flex h-11 w-1/2 items-center justify-center rounded-full" : "button-dark-purple w-full h-12 !rounded-full mt-2 text-sm cursor-pointer flex items-center justify-center gap-2"}
          >
            {isSubmitting && <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{isSubmitting ? t("loginSheet.submitting") : t("login")}</span>
          </button>

        </form>

        {feature && <>
          <button className="mt-6 w-full text-center text-sm text-[var(--text-secondary)]" aria-expanded={support} onClick={() => setSupport(!support)}>
            {en ? "Forgot password?" : "ลืมรหัสผ่าน?"}
          </button>
          {support && <p role="status" className="mt-3 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] p-3 text-center text-sm">{en ? "Contact customer support to reset your password." : "ติดต่อฝ่ายบริการลูกค้าเพื่อขอตั้งรหัสผ่านใหม่"}</p>}
        </>}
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
