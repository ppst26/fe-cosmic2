"use client";

import React from "react";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { Building2, ChevronRight, Radio } from "lucide-react";
import {
  getSignUpBankById,
  getSignUpChannelById,
} from "@/data/signupMockData";
import type { SignUpStepTwoData } from "@/types/signup";
import {
  BANK_ACCOUNT_MAX_DIGITS,
  PERSON_NAME_MAX_LENGTH,
  sanitizeBankAccount,
  sanitizePersonName,
} from "@/lib/fieldInput";

const labelClass = "block text-xs font-semibold text-zinc-300 mb-1.5";
const fieldClass =
  "flex items-center min-h-12 px-3.5 bg-[var(--bg-app)] border-0 rounded-2xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all w-full";
const inputClass =
  "w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none";

function SignUpPlainInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  inputMode,
  autoComplete,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <div className={fieldClass}>
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          maxLength={maxLength}
          className={inputClass}
        />
      </div>
    </div>
  );
}

function SignUpPickerTrigger({
  id,
  label,
  placeholder,
  valueLabel,
  icon,
  onClick,
}: {
  id: string;
  label: string;
  placeholder: string;
  valueLabel?: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  const hasValue = Boolean(valueLabel);

  return (
    <div>
      <span id={`${id}-label`} className={labelClass}>{label}</span>
      <button
        type="button"
        id={id}
        aria-labelledby={`${id}-label`}
        onClick={onClick}
        className={`${fieldClass} cursor-pointer text-left gap-2.5`}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface)] text-zinc-300">
          {icon}
        </span>
        <span
          className={`min-w-0 flex-1 truncate text-sm ${
            hasValue ? "text-white" : "text-zinc-500"
          }`}
        >
          {hasValue ? valueLabel : placeholder}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
      </button>
    </div>
  );
}

interface SignUpStepTwoProps {
  formId: string;
  data: SignUpStepTwoData;
  onChange: (patch: Partial<SignUpStepTwoData>) => void;
  onBack: () => void;
  onSubmit: () => void;
  onOpenBankPicker: () => void;
  onOpenChannelPicker: () => void;
  isSubmitting?: boolean;
}

export function SignUpStepTwo({
  formId,
  data,
  onChange,
  onBack,
  onSubmit,
  onOpenBankPicker,
  onOpenChannelPicker,
  isSubmitting = false,
}: SignUpStepTwoProps) {
  const locale = useLocale();
  const en = usePathname() !== "/" && locale === "en";
  const selectedBank = getSignUpBankById(data.bankId);
  const selectedChannel = getSignUpChannelById(data.channelId);

  return (
    <form
      id={formId}
      className="flex flex-col gap-3.5"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <h3 className="text-lg font-extrabold text-white text-center">{en ? "Account information" : "ข้อมูลบัญชี"}</h3>
      <p className="text-center text-xs text-zinc-400 -mt-2 mb-1">{en ? "Step 2 of 2" : "ขั้นตอน 2 จาก 2"}</p>

      <div className="grid grid-cols-2 gap-3">
        <SignUpPlainInput
          id="signup-first-name"
          label={en ? "First name" : "ชื่อจริง"}
          value={data.firstName}
          onChange={(firstName) => onChange({ firstName: sanitizePersonName(firstName) })}
          placeholder={en ? "First name" : "ชื่อจริง"}
          autoComplete="given-name"
          maxLength={PERSON_NAME_MAX_LENGTH}
        />
        <SignUpPlainInput
          id="signup-last-name"
          label={en ? "Last name" : "นามสกุล"}
          value={data.lastName}
          onChange={(lastName) => onChange({ lastName: sanitizePersonName(lastName) })}
          placeholder={en ? "Last name" : "นามสกุล"}
          autoComplete="family-name"
          maxLength={PERSON_NAME_MAX_LENGTH}
        />
      </div>

      <SignUpPlainInput
        id="signup-bank-account"
        label={en ? "Bank account number" : "เลขที่บัญชีธนาคาร"}
        value={data.bankAccountNumber}
        onChange={(bankAccountNumber) =>
          onChange({ bankAccountNumber: sanitizeBankAccount(bankAccountNumber) })
        }
        placeholder={en ? "Account number" : "เลขที่บัญชี"}
        inputMode="numeric"
        maxLength={BANK_ACCOUNT_MAX_DIGITS}
        autoComplete="off"
      />

      <SignUpPickerTrigger
        id="signup-bank"
        label={en ? "Bank" : "ธนาคาร"}
        placeholder={en ? "Choose bank" : "เลือกธนาคาร"}
        valueLabel={selectedBank?.label}
        icon={<Building2 className="h-4 w-4" />}
        onClick={onOpenBankPicker}
      />

      <SignUpPickerTrigger
        id="signup-channel"
        label={en ? "How did you hear about us?" : "รู้จักจากช่องทาง"}
        placeholder={en ? "Choose channel" : "เลือกช่องทาง"}
        valueLabel={selectedChannel?.label}
        icon={<Radio className="h-4 w-4" />}
        onClick={onOpenChannelPicker}
      />

      <div className="mt-2 grid grid-cols-[2fr_3fr] gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 rounded-full bg-[var(--bg-app)] text-sm font-bold text-zinc-300 hover:bg-[var(--bg-surface-2)] hover:text-white transition cursor-pointer border-0"
        >
          {en ? "Back" : "ย้อนกลับ"}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="button-dark-purple h-12 !rounded-full text-sm cursor-pointer flex items-center justify-center"
        >
          {isSubmitting ? en ? "Registering…" : "กำลังสมัคร..." : en ? "Register" : "สมัครสมาชิก"}
        </button>
      </div>
    </form>
  );
}
