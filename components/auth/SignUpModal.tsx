"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useEffect, useId, useState } from "react";
import { Eye, EyeOff, Lock, Phone } from "lucide-react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useSignUpOptions } from "@/app/hooks/api/member";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useT } from "@/lib/i18n/I18nProvider";
import {
  isBankAccountNumber,
  isPasswordLengthOk,
  isPersonName,
  isThaiMobilePhone,
  PASSWORD_MAX_LENGTH,
  PHONE_DIGIT_LENGTH,
  sanitizePassword,
  sanitizePhone,
} from "@/lib/fieldInput";
import type { SignUpStep, SignUpStepOneData, SignUpStepTwoData } from "@/app/types/signup";
import { SignUpPickerGridItem, SignUpPickerSheet } from "@/components/auth/SignUpPickerSheet";
import { SignUpStepTwo } from "@/components/auth/SignUpStepTwo";
import { CosmicLogo } from "@/components/brand/CosmicLogo";
import { useToast } from "@/context/ToastContext";

const EMPTY_STEP_ONE: SignUpStepOneData = {
  phone: "",
  password: "",
  confirmPassword: "",
};

const EMPTY_STEP_TWO: SignUpStepTwoData = {
  firstName: "",
  lastName: "",
  bankAccountNumber: "",
  bankId: null,
  channelId: null,
};

const labelClass = "block text-xs font-semibold text-zinc-300 mb-1.5";
const fieldClass =
  "flex items-center h-12 px-3.5 bg-[var(--bg-app)] border-0 rounded-2xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all";
const inputClass =
  "w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none";

function SignUpField({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  leadingIcon,
  trailing,
  autoComplete,
  inputMode,
  maxLength,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  leadingIcon: React.ReactNode;
  trailing?: React.ReactNode;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <div className={`${fieldClass} gap-2`}>
        <span className="shrink-0 text-zinc-400">{leadingIcon}</span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          className={inputClass}
        />
        {trailing}
      </div>
    </div>
  );
}

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick?: () => void;
}

export function SignUpModal({ isOpen, onClose, onLoginClick }: SignUpModalProps) {
  const formId = useId();
  const t = useT("auth");
  const { register } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();
  const [step, setStep] = useState<SignUpStep>(1);
  const [stepOne, setStepOne] = useState<SignUpStepOneData>(EMPTY_STEP_ONE);
  const [stepTwo, setStepTwo] = useState<SignUpStepTwoData>(EMPTY_STEP_TWO);
  const [signUpPicker, setSignUpPicker] = useState<null | "bank" | "channel">(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const signUpOptions = useSignUpOptions();

  const resetForm = () => {
    setStep(1);
    setStepOne(EMPTY_STEP_ONE);
    setStepTwo(EMPTY_STEP_TWO);
    setSignUpPicker(null);
    setShowPassword(false);
    setShowConfirm(false);
  };

  useEffect(() => {
    if (!isOpen) resetForm();
  }, [isOpen]);

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  const handleStepOneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = sanitizePhone(stepOne.phone);
    if (!isThaiMobilePhone(phone)) {
      showToast(t("validation.phone"), "error");
      return;
    }
    if (!isPasswordLengthOk(stepOne.password)) {
      showToast(t("validation.passwordLength"), "error");
      return;
    }
    if (stepOne.password !== stepOne.confirmPassword) {
      showToast(t("validation.passwordMismatch"), "error");
      return;
    }
    setStep(2);
  };

  const handleStepTwoSubmit = async () => {
    if (!isPersonName(stepTwo.firstName)) {
      showToast(t("validation.firstName"), "error");
      return;
    }
    if (!isPersonName(stepTwo.lastName)) {
      showToast(t("validation.lastName"), "error");
      return;
    }
    if (!isBankAccountNumber(stepTwo.bankAccountNumber)) {
      showToast(t("validation.bankAccount"), "error");
      return;
    }
    if (!stepTwo.bankId) {
      showToast(t("validation.bankRequired"), "error");
      return;
    }
    if (!stepTwo.channelId) {
      showToast(t("validation.channelRequired"), "error");
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      phone: sanitizePhone(stepOne.phone),
      password: stepOne.password,
      firstName: stepTwo.firstName.trim(),
      lastName: stepTwo.lastName.trim(),
      bankAccountNumber: stepTwo.bankAccountNumber,
      bankId: stepTwo.bankId,
      channelId: stepTwo.channelId,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      showToast(result.error ?? t("signUpSheet.failed"), "error");
      return;
    }

    showToast(t("signUpSheet.success"), "success");
    resetForm();
    onClose();
  };

  const handleLoginFromFooter = () => {
    resetForm();
    onClose();
    onLoginClick?.();
  };

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[105] flex items-end justify-center bg-black/80 animate-fade-in md:items-center md:p-4">
      <div
        className="m-dialog-panel relative w-full max-w-[740px] max-h-[min(92dvh,720px)] flex flex-col md:flex-row border-0 rounded-t-[24px] md:rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        <button
          type="button"
          onClick={() => {
            resetForm();
            onClose();
          }}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          aria-label="ปิด"
        >
          ✕
        </button>

        {/* แบนเนอร์สมัครสมาชิก (มือถือ: ด้านบน 1200:491) */}
        <div className="relative aspect-[1200/491] w-full shrink-0 overflow-hidden md:hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/signup/banner.webp" alt="" width={960} height={393} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        <div className="min-w-0 flex-1 overflow-y-auto px-4 sm:px-5 md:px-8 pb-6 pt-4 md:py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {step === 1 ? (
            <form className="space-y-3.5" onSubmit={handleStepOneSubmit}>
              <h3 className="text-2xl font-medium text-white">สมัครสมาชิก</h3>

              <SignUpField
                id="signup-phone"
                label="เบอร์โทรศัพท์"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={stepOne.phone}
                onChange={(phone) => setStepOne((p) => ({ ...p, phone: sanitizePhone(phone) }))}
                placeholder="กรอกเบอร์โทรศัพท์"
                maxLength={PHONE_DIGIT_LENGTH}
                leadingIcon={<Phone className="h-5 w-5" />}
              />

              <SignUpField
                id="signup-password"
                label="รหัสผ่าน"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={stepOne.password}
                onChange={(password) =>
                  setStepOne((p) => ({ ...p, password: sanitizePassword(password) }))
                }
                placeholder="กรอกรหัสผ่าน"
                maxLength={PASSWORD_MAX_LENGTH}
                leadingIcon={<Lock className="h-5 w-5" />}
                trailing={
                  <button
                    type="button"
                    className="shrink-0 text-zinc-400 hover:text-white cursor-pointer"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
              />

              <SignUpField
                id="signup-confirm"
                label="ยืนยันรหัสผ่าน"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={stepOne.confirmPassword}
                onChange={(confirmPassword) =>
                  setStepOne((p) => ({ ...p, confirmPassword: sanitizePassword(confirmPassword) }))
                }
                placeholder="กรอกรหัสผ่านอีกครั้ง"
                maxLength={PASSWORD_MAX_LENGTH}
                leadingIcon={<Lock className="h-5 w-5" />}
                trailing={
                  <button
                    type="button"
                    className="shrink-0 text-zinc-400 hover:text-white cursor-pointer"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
                  >
                    {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
              />

              <button
                type="submit"
                className="button-dark-purple w-full h-12 mt-2 text-sm cursor-pointer flex items-center justify-center gap-2 !rounded-full"
              >
                <span>ถัดไป</span>
              </button>

              <p className="text-center text-xs text-zinc-400 pt-1">
                มีบัญชีอยู่แล้ว?{" "}
                <button
                  type="button"
                  className="font-bold text-zinc-400 hover:text-white hover:underline cursor-pointer"
                  onClick={handleLoginFromFooter}
                >
                  เข้าสู่ระบบ
                </button>
              </p>
            </form>
          ) : (
            <SignUpStepTwo
              formId={formId}
              data={stepTwo}
              onChange={(patch) => setStepTwo((prev) => ({ ...prev, ...patch }))}
              onBack={() => {
                setSignUpPicker(null);
                setStep(1);
              }}
              onSubmit={handleStepTwoSubmit}
              onOpenBankPicker={() => setSignUpPicker("bank")}
              onOpenChannelPicker={() => setSignUpPicker("channel")}
              isSubmitting={isSubmitting}
            />
          )}
        </div>

        {/* แบนเนอร์แนวตั้ง (desktop: ด้านขวา) */}
        <div className="relative hidden w-[280px] shrink-0 self-stretch overflow-hidden md:block" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/signup/banner-tall.webp" alt="" width={640} height={1137} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </div>

        <SignUpPickerSheet
          isOpen={signUpPicker === "bank"}
          onClose={() => setSignUpPicker(null)}
          ariaLabel="เลือกธนาคาร"
        >
          <ResourceGate resource={signUpOptions} loadingLabel={t("signUpSheet.loadingBanks")} errorTitle={t("signUpSheet.banksFailed")}>
            {(options) => (
          <div className="grid grid-cols-4 gap-2 px-1 pt-2">
            {options.banks.map((bank) => (
              <SignUpPickerGridItem
                key={bank.id}
                label={bank.label}
                coverTone={bank.coverTone}
                selected={stepTwo.bankId === bank.id}
                onSelect={() => {
                  setStepTwo((prev) => ({ ...prev, bankId: bank.id }));
                  setSignUpPicker(null);
                }}
              />
            ))}
          </div>
            )}
          </ResourceGate>
        </SignUpPickerSheet>

        <SignUpPickerSheet
          isOpen={signUpPicker === "channel"}
          onClose={() => setSignUpPicker(null)}
          ariaLabel="เลือกช่องทาง"
        >
          <ResourceGate resource={signUpOptions} loadingLabel={t("signUpSheet.loadingChannels")} errorTitle={t("signUpSheet.channelsFailed")}>
            {(options) => (
          <div className="grid grid-cols-4 gap-2 px-1 pt-2">
            {options.channels.map((channel) => (
              <SignUpPickerGridItem
                key={channel.id}
                label={channel.label}
                coverTone={channel.coverTone}
                selected={stepTwo.channelId === channel.id}
                onSelect={() => {
                  setStepTwo((prev) => ({ ...prev, channelId: channel.id }));
                  setSignUpPicker(null);
                }}
              />
            ))}
          </div>
            )}
          </ResourceGate>
        </SignUpPickerSheet>
      </div>
    </div>
  );
}
