"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import {
  User as UserIcon,
  Copy,
  Check,
  Edit3,
  ChevronRight,
  Plus,
  Landmark,
  Smartphone,
  ShieldCheck,
  KeyRound,
  Lock,
  Calendar,
  Share2,
  Crown,
  X,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { LoginModal } from "@/components/LoginModal";
import { WalletModal } from "@/components/WalletModal";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuth } from "@/context/AuthContext";
import { ProfileAvatarPicker } from "@/app/components/profile/ProfileAvatarPicker";
import { AVATAR_PRESETS, avatarPresetImageUrl } from "@/app/data/avatarPresets";
import { useToast } from "@/context/ToastContext";

interface BankAccount {
  id: string;
  bankName: string;
  bankCode: "ktb" | "scb" | "kbank" | "bbl" | "bay" | "ttb";
  accountNumber: string;
  accountHolder: string;
  isPrimary: boolean;
  status: "verified" | "pending";
}

interface WalletAccount {
  id: string;
  provider: "truemoney";
  phoneNumber: string;
  accountHolder: string;
  isPrimary: boolean;
  status: "verified" | "pending";
}

export default function ProfilePage() {
  const { user, updateAvatarPreset } = useAuth();
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);
  const { showToast } = useToast();

  // Tabs: "info" (ข้อมูลส่วนตัว) vs "bank" (บัญชีธนาคาร)
  const [activeTab, setActiveTab] = useState<"info" | "bank">("info");

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // User Profile Field States
  const [lineId, setLineId] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");

  // Bank Accounts State (ตรงตามรูปภาพต้นแบบ)
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([
    {
      id: "b1",
      bankName: "ธนาคาร กรุงไทย จำกัด (มหาชน)",
      bankCode: "ktb",
      accountNumber: "661-3-71722-3",
      accountHolder: "-",
      isPrimary: false,
      status: "pending",
    },
    {
      id: "b2",
      bankName: "ธนาคาร ไทยพาณิชย์ จำกัด (มหาชน)",
      bankCode: "scb",
      accountNumber: "091-0-17077-8",
      accountHolder: user?.displayName ? `${user.displayName} (VIP 3)` : "demo legend_002",
      isPrimary: true,
      status: "verified",
    },
  ]);

  // TrueMoney Wallets State
  const [walletAccounts, setWalletAccounts] = useState<WalletAccount[]>([
    {
      id: "w1",
      provider: "truemoney",
      phoneNumber: "095-5-08117-0",
      accountHolder: user?.displayName || "demo legend_002",
      isPrimary: false,
      status: "pending",
    },
  ]);

  // Modal States
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isLineModalOpen, setIsLineModalOpen] = useState(false);
  const [isBirthModalOpen, setIsBirthModalOpen] = useState(false);
  const [isAddBankModalOpen, setIsAddBankModalOpen] = useState(false);
  const [isAddWalletModalOpen, setIsAddWalletModalOpen] = useState(false);
  const [isChangePrimaryModalOpen, setIsChangePrimaryModalOpen] = useState(false);

  // Form Inputs
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPin, setNewPin] = useState("");
  const [tempLine, setTempLine] = useState("");
  const [tempBirth, setTempBirth] = useState("");

  // Add Bank Form Inputs
  const [newBankCode, setNewBankCode] = useState<"kbank" | "scb" | "ktb" | "bbl" | "bay">("kbank");
  const [newAccountNumber, setNewAccountNumber] = useState("");
  const [newAccountHolder, setNewAccountHolder] = useState(user?.displayName || "คุณพีพี (VIP 3)");

  // Add Wallet Form Inputs
  const [newWalletPhone, setNewWalletPhone] = useState("");

  // Global Modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [walletModal, setWalletModal] = useState<{
    isOpen: boolean;
    tab?: "deposit-withdraw" | "promo" | "history";
    subTab?: "deposit" | "withdraw";
  }>({ isOpen: false, tab: "deposit-withdraw", subTab: "deposit" });

  const handleCopy = (text: string, key: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(`คัดลอก ${text} เรียบร้อยแล้ว!`, "success");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleShareReferral = async () => {
    const url = `https://demo-legend.ctmx.pro/ref/${user?.username || "demolege854905112"}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "สมัครเล่นเกมกับ XGAMBET CTMX Legend Pro",
          text: `ร่วมสนุกกับ XGAMBET สมัครผ่านลิงก์นี้ รับโบนัสฟรีทันที!`,
          url,
        });
        return;
      } catch {
        // Fallback
      }
    }
    handleCopy(url, "ref-link");
  };

  // Helper Bank Colors & Info
  const getBankInfo = (code: string) => {
    switch (code) {
      case "ktb":
        return {
          name: "ธนาคาร กรุงไทย จำกัด (มหาชน)",
          bg: "bg-[#00a6e6]",
          textColor: "text-[#00a6e6]",
          short: "KTB",
        };
      case "scb":
        return {
          name: "ธนาคาร ไทยพาณิชย์ จำกัด (มหาชน)",
          bg: "bg-[#f0b92b]",
          textColor: "text-[#f9c93c]",
          short: "SCB",
        };
      case "kbank":
        return {
          name: "ธนาคาร กสิกรไทย จำกัด (มหาชน)",
          bg: "bg-[#12803b]",
          textColor: "text-emerald-400",
          short: "KBANK",
        };
      case "bbl":
        return {
          name: "ธนาคาร กรุงเทพ จำกัด (มหาชน)",
          bg: "bg-[#1e3a8a]",
          textColor: "text-blue-400",
          short: "BBL",
        };
      case "bay":
        return {
          name: "ธนาคาร กรุงศรีอยุธยา จำกัด (มหาชน)",
          bg: "bg-[#f59e0b]",
          textColor: "text-amber-400",
          short: "BAY",
        };
      default:
        return {
          name: "ธนาคาร พาณิชย์",
          bg: "bg-purple-600",
          textColor: "text-purple-400",
          short: "BANK",
        };
    }
  };

  const handleAddBank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccountNumber || newAccountNumber.length < 8) {
      showToast("กรุณากรอกเลขบัญชีให้ถูกต้อง", "error");
      return;
    }
    const info = getBankInfo(newBankCode);
    const newBank: BankAccount = {
      id: `b-${Date.now()}`,
      bankName: info.name,
      bankCode: newBankCode,
      accountNumber: newAccountNumber,
      accountHolder: newAccountHolder,
      isPrimary: bankAccounts.length === 0,
      status: "pending",
    };
    setBankAccounts((prev) => [...prev, newBank]);
    setIsAddBankModalOpen(false);
    setNewAccountNumber("");
    showToast("ส่งข้อมูลบัญชีธนาคารเรียบร้อยแล้ว อยู่ระหว่างตรวจสอบ", "success");
  };

  const handleAddWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWalletPhone || newWalletPhone.length < 10) {
      showToast("กรุณากรอกเบอร์โทรศัพท์ทรูมันนี่ 10 หลัก", "error");
      return;
    }
    const newWallet: WalletAccount = {
      id: `w-${Date.now()}`,
      provider: "truemoney",
      phoneNumber: newWalletPhone,
      accountHolder: user?.displayName || "คุณพีพี (VIP 3)",
      isPrimary: walletAccounts.length === 0,
      status: "pending",
    };
    setWalletAccounts((prev) => [...prev, newWallet]);
    setIsAddWalletModalOpen(false);
    setNewWalletPhone("");
    showToast("ส่งข้อมูลบัญชีทรูมันนี่เรียบร้อยแล้ว อยู่ระหว่างตรวจสอบ", "success");
  };

  const handleSetPrimary = (bankId: string) => {
    setBankAccounts((prev) =>
      prev.map((b) => ({
        ...b,
        isPrimary: b.id === bankId,
      }))
    );
    setIsChangePrimaryModalOpen(false);
    showToast("ตั้งเป็นบัญชีหลักเรียบร้อยแล้ว", "success");
  };

  const usernameVal = user?.username || "demolege854905112";
  const refCodeVal = "fsxEPHd2ro";
  const refLinkVal = `https://demo-legend.ctmx.pro/ref/${usernameVal}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Header Bar */}
      <HeaderBar
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenRegister={() => setIsLoginOpen(true)}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={() =>
          setWalletModal({ isOpen: true, tab: "deposit-withdraw", subTab: "deposit" })
        }
        onOpenWithdraw={() =>
          setWalletModal({ isOpen: true, tab: "deposit-withdraw", subTab: "withdraw" })
        }
      />

      {/* 2. Main Profile Content Container (Mobile-first 414px styled & centered desktop) */}
      <main className="flex-1 w-full max-w-[500px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-4">
        {/* ========================================================= */}
        {/* A. Reusable Breadcrumbs (หน้าหลัก / ข้อมูลส่วนตัว + ปุ่มแชร์)  */}
        {/* ========================================================= */}
        <Breadcrumb
          items={[
            { label: "หน้าหลัก", href: "/" },
            { label: activeTab === "info" ? "ข้อมูลส่วนตัว" : "บัญชีธนาคาร" },
          ]}
          shareTitle="โปรไฟล์สมาชิก XGAMBET CTMX Legend Pro"
        />

        {/* ========================================================= */}
        {/* B. Top Segmented Tabs: [ข้อมูลส่วนตัว]  [บัญชีธนาคาร]         */}
        {/* ========================================================= */}
        <div className="relative flex border-b border-white/[0.08] mb-1">
          <button
            type="button"
            onClick={() => setActiveTab("info")}
            className={`flex-1 py-3 text-center text-sm sm:text-base font-extrabold transition-all cursor-pointer border-0 relative ${
              activeTab === "info"
                ? "text-white"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            ข้อมูลส่วนตัว
            {activeTab === "info" && (
              <span className="absolute bottom-0 inset-x-6 sm:inset-x-12 h-[2.5px] bg-[#f9c93c] rounded-full shadow-[0_0_12px_rgba(249,201,60,0.8)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("bank")}
            className={`flex-1 py-3 text-center text-sm sm:text-base font-extrabold transition-all cursor-pointer border-0 relative ${
              activeTab === "bank"
                ? "text-white"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            บัญชีธนาคาร
            {activeTab === "bank" && (
              <span className="absolute bottom-0 inset-x-6 sm:inset-x-12 h-[2.5px] bg-[#f9c93c] rounded-full shadow-[0_0_12px_rgba(249,201,60,0.8)]" />
            )}
          </button>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: ข้อมูลส่วนตัว (Personal Information)               */}
        {/* ========================================================= */}
        {activeTab === "info" && (
          <div className="space-y-4 animate-fade-in">
            {/* 0. รูปโปรไฟล์ — แตะเพื่อเลือก preset */}
            <section className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAvatarPickerOpen(true)}
                aria-label="เปลี่ยนรูปโปรไฟล์"
                className="rounded-full border-0 bg-transparent p-0 cursor-pointer ring-2 ring-[#f9c93c]/60"
              >
                <img
                  src={avatarPresetImageUrl(user?.avatarPresetId ?? AVATAR_PRESETS[0].id, 160)}
                  alt=""
                  width={88}
                  height={88}
                  className="h-[88px] w-[88px] rounded-full object-cover"
                />
              </button>
              <p className="text-xs text-zinc-500">แตะรูปเพื่อเปลี่ยนโปรไฟล์</p>
            </section>
            <ProfileAvatarPicker
              open={isAvatarPickerOpen}
              onOpenChange={setIsAvatarPickerOpen}
              currentPresetId={user?.avatarPresetId ?? AVATAR_PRESETS[0].id}
              onSelect={updateAvatarPreset}
            />

            {/* 1. Card ข้อมูลบัญชีสมาชิก */}
            <div className="rounded-[22px] bg-[#151515] p-2.5 sm:p-3 border border-white/[0.04] space-y-2 shadow-sm">
              {/* Row 1: ยูสเซอร์เข้าเกม */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  ยูสเซอร์เข้าเกม
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-bold text-white font-mono">
                    {usernameVal}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(usernameVal, "username")}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                    title="คัดลอกยูสเซอร์"
                  >
                    {copiedKey === "username" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Row 2: รหัสผ่าน */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  รหัสผ่าน
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-mono tracking-widest text-zinc-300">
                    ******
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPasswordModalOpen(true)}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                    title="แก้ไขรหัสผ่าน"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Row 3: รหัส PIN */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  รหัส PIN
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-mono tracking-widest text-zinc-300">
                    ****
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPinModalOpen(true)}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                    title="แก้ไขรหัส PIN"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Row 4: LINE */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  LINE
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-400">
                    {lineId || "-"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTempLine(lineId);
                      setIsLineModalOpen(true);
                    }}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                    title="แก้ไข LINE ID"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Row 5: วันเกิด */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  วันเกิด
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-400">
                    {birthDate || "ยังไม่ได้ลงทะเบียน"}
                  </span>
                  {!birthDate && (
                    <button
                      type="button"
                      onClick={() => setIsBirthModalOpen(true)}
                      className="text-xs font-bold text-purple-300 hover:text-purple-200 underline bg-transparent border-0 cursor-pointer ml-1"
                    >
                      ลงทะเบียน
                    </button>
                  )}
                </div>
              </div>

              {/* Row 6: VIP */}
              <div
                onClick={() =>
                  alert("สิทธิพิเศษสมาชิก VIP: คืนยอดเสียสูงขึ้น, โบนัสวันเกิด, ผู้จัดการบัญชีส่วนตัว")
                }
                className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between cursor-pointer hover:bg-[#212121] transition-colors"
              >
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  VIP
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-black">
                    <Crown className="w-3.5 h-3.5 text-amber-400" />
                    <span>VIP 3</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-400" />
                </div>
              </div>
            </div>

            {/* 2. Card ชวนเพื่อนรับโบนัส (ตามภาพ Screenshot 1 เป๊ะ) */}
            <div className="rounded-[22px] bg-[#151515] p-4 border border-white/[0.04] space-y-3 shadow-sm">
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                ชวนเพื่อนรับโบนัส
              </h3>

              {/* รหัสชวนเพื่อน */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  รหัสชวนเพื่อน
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-[13px] font-bold text-white font-mono">
                    {refCodeVal}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(refCodeVal, "ref-code")}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                    title="คัดลอกรหัสชวนเพื่อน"
                  >
                    {copiedKey === "ref-code" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* ลิงก์ชวนเพื่อน */}
              <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                  ลิงก์ชวนเพื่อน
                </span>
                <div className="flex items-center gap-2.5 max-w-[62%] sm:max-w-[70%]">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-300 font-mono truncate">
                    {refLinkVal}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(refLinkVal, "ref-link")}
                    className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer shrink-0"
                    title="คัดลอกลิงก์ชวนเพื่อน"
                  >
                    {copiedKey === "ref-link" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* ปุ่ม: แชร์รับรายได้ (Black-Purple Theme) */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleShareReferral}
                  className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98"
                >
                  <Share2 className="w-4 h-4" />
                  <span>แชร์รับรายได้</span>
                </button>
              </div>

              {/* ลิงก์ไปหน้ารายได้จากเครือข่าย */}
              <div className="text-center pt-1">
                <Link
                  href="/referral"
                  className="text-xs font-bold text-purple-300 hover:text-white transition-colors no-underline inline-flex items-center gap-1"
                >
                  <span>ดูรายงานและถอนรายได้เครือข่าย</span>
                  <span>➔</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: บัญชีธนาคาร (Bank Accounts - ตาม Screenshot 2 เป๊ะ) */}
        {/* ========================================================= */}
        {activeTab === "bank" && (
          <div className="space-y-4 animate-fade-in">
            {/* 1. การ์ดรายการบัญชีธนาคาร */}
            <div className="rounded-[22px] bg-[#151515] p-3.5 sm:p-4 border border-white/[0.04] space-y-3 shadow-sm">
              <div className="space-y-2.5">
                {bankAccounts.map((b) => {
                  const bInfo = getBankInfo(b.bankCode);

                  return (
                    <div
                      key={b.id}
                      className={`relative rounded-2xl bg-[#1b1b1b] p-3.5 flex items-center gap-3 border transition-all ${
                        b.isPrimary
                          ? "border-purple-500/50 ring-1 ring-purple-500/30"
                          : "border-white/[0.04]"
                      }`}
                    >
                      {/* Bank Logo Emblem */}
                      <div
                        className={`w-11 h-11 rounded-2xl ${bInfo.bg} flex items-center justify-center text-white shrink-0 shadow-sm`}
                      >
                        <Landmark className="w-5 h-5 text-white" />
                      </div>

                      {/* Bank Info */}
                      <div className="flex-1 min-w-0 pr-16 sm:pr-20">
                        <span className="text-xs sm:text-[13px] font-extrabold text-white block truncate leading-tight">
                          {b.bankName}
                        </span>
                        <span className="text-sm sm:text-base font-black text-white font-mono tracking-wider block mt-0.5 leading-tight">
                          {b.accountNumber}
                        </span>
                        <span className="text-[11px] text-zinc-400 block truncate mt-0.5 leading-tight">
                          {b.accountHolder}
                        </span>
                      </div>

                      {/* Status / Primary Badge (Top Right) */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        {b.isPrimary ? (
                          <span className="badge-pill-accent px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-extrabold border border-[color-mix(in_srgb,var(--brand-violet-500)_35%,transparent)]">
                            บัญชีหลัก
                          </span>
                        ) : b.status === "pending" ? (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] sm:text-[11px] font-extrabold border border-amber-500/30">
                            รอตรวจสอบ
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] sm:text-[11px] font-extrabold border border-emerald-500/30">
                            ยืนยันแล้ว
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ปุ่ม: + เพิ่มบัญชี */}
              <button
                type="button"
                onClick={() => setIsAddBankModalOpen(true)}
                className="w-full py-3 rounded-xl bg-[#1b1b1b] hover:bg-[#232323] text-white flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer border border-white/[0.06] active:scale-98"
              >
                <Plus className="w-4 h-4 text-purple-400 stroke-[2.5]" />
                <span>เพิ่มบัญชี</span>
              </button>

              {/* ปุ่มข้อความ: เปลี่ยนบัญชีหลัก */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setIsChangePrimaryModalOpen(true)}
                  className="text-xs sm:text-[13px] font-extrabold text-purple-300 hover:text-white bg-transparent border-0 cursor-pointer transition-colors"
                >
                  เปลี่ยนบัญชีหลัก
                </button>
              </div>
            </div>

            {/* 2. การ์ดบัญชี True Wallet (ตาม Screenshot 2) */}
            <div className="rounded-[22px] bg-[#151515] p-3.5 sm:p-4 border border-white/[0.04] space-y-3 shadow-sm">
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                บัญชี True Wallet
              </h3>

              <div className="space-y-2.5">
                {walletAccounts.map((w) => (
                  <div
                    key={w.id}
                    className="relative rounded-2xl bg-[#1b1b1b] p-3.5 flex items-center gap-3 border border-white/[0.04]"
                  >
                    {/* TrueMoney Emblem */}
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#ff6b00] to-[#ea1d25] flex items-center justify-center text-white shrink-0 shadow-sm p-1.5">
                      <Smartphone className="w-5 h-5 text-white" />
                    </div>

                    {/* Wallet Details */}
                    <div className="flex-1 min-w-0 pr-16 sm:pr-20">
                      <span className="text-xs sm:text-[13px] font-extrabold text-white block truncate leading-tight">
                        ทรูมันนี่ วอลเล็ท
                      </span>
                      <span className="text-sm sm:text-base font-black text-white font-mono tracking-wider block mt-0.5 leading-tight">
                        {w.phoneNumber}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[10px] sm:text-[11px] font-extrabold border border-amber-500/30">
                        รอตรวจสอบ
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ปุ่ม: + เพิ่มบัญชี */}
              <button
                type="button"
                onClick={() => setIsAddWalletModalOpen(true)}
                className="w-full py-3 rounded-xl bg-[#1b1b1b] hover:bg-[#232323] text-white flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer border border-white/[0.06] active:scale-98"
              >
                <Plus className="w-4 h-4 text-purple-400 stroke-[2.5]" />
                <span>เพิ่มบัญชี</span>
              </button>

              {/* ข้อความ: ตั้งค่าบัญชีทรูมันนี่ */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => alert("ระบบตั้งค่าความปลอดภัยบัญชีทรูมันนี่ วอลเล็ท")}
                  className="text-xs sm:text-[13px] font-extrabold text-purple-300 hover:text-white bg-transparent border-0 cursor-pointer transition-colors"
                >
                  ตั้งค่าบัญชีทรูมันนี่
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* 3. MODALS FOR PROFILE ACTIONS                             */}
      {/* ========================================================= */}

      {/* 3.1 Modal: เปลี่ยนรหัสผ่าน */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsPasswordModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[400px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" />
                <span>เปลี่ยนรหัสผ่าน</span>
              </h3>
              <button onClick={() => setIsPasswordModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">รหัสผ่านใหม่</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="ระบุรหัสผ่านใหม่อย่างน้อย 6 ตัวอักษร"
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">ยืนยันรหัสผ่านใหม่</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
                />
              </div>
            </div>
            <button
              onClick={() => {
                if (!newPassword || newPassword !== confirmPassword) {
                  showToast("รหัสผ่านไม่ตรงกัน หรือยังไม่ได้ระบุ", "error");
                  return;
                }
                setIsPasswordModalOpen(false);
                setNewPassword("");
                setConfirmPassword("");
                showToast("เปลี่ยนรหัสผ่านสำเร็จเรียบร้อย", "success");
              }}
              className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              บันทึกรหัสผ่านใหม่
            </button>
          </div>
        </div>
      )}

      {/* 3.2 Modal: เปลี่ยนรหัส PIN */}
      {isPinModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsPinModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[400px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-purple-400" />
                <span>เปลี่ยนรหัส PIN (4 หลัก)</span>
              </h3>
              <button onClick={() => setIsPinModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="text-xs text-zinc-400 font-bold block mb-1">รหัส PIN 4 หลัก</label>
              <input
                type="password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="••••"
                className="w-full h-12 text-center text-2xl font-mono tracking-widest rounded-xl bg-[#1b1b1b] border border-white/10 text-white outline-none focus:border-purple-500"
              />
            </div>
            <button
              onClick={() => {
                if (newPin.length !== 4) {
                  showToast("กรุณาระบุรหัส PIN ให้ครบ 4 หลัก", "error");
                  return;
                }
                setIsPinModalOpen(false);
                setNewPin("");
                showToast("ตั้งรหัส PIN 4 หลักใหม่เรียบร้อยแล้ว", "success");
              }}
              className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              บันทึกรหัส PIN
            </button>
          </div>
        </div>
      )}

      {/* 3.3 Modal: แก้ไข LINE ID */}
      {isLineModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsLineModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[400px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white">ผูกบัญชี LINE</h3>
              <button onClick={() => setIsLineModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="text-xs text-zinc-400 font-bold block mb-1">LINE ID ของคุณ</label>
              <input
                type="text"
                value={tempLine}
                onChange={(e) => setTempLine(e.target.value)}
                placeholder="เช่น @user_legend หรือ line_id"
                className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
              />
            </div>
            <button
              onClick={() => {
                setLineId(tempLine);
                setIsLineModalOpen(false);
                showToast("อัปเดต LINE ID เรียบร้อย", "success");
              }}
              className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              บันทึกข้อมูล
            </button>
          </div>
        </div>
      )}

      {/* 3.4 Modal: ลงทะเบียนวันเกิด */}
      {isBirthModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsBirthModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[400px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>ลงทะเบียนวันเกิด</span>
              </h3>
              <button onClick={() => setIsBirthModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-200 leading-relaxed">
                🎉 ข้อมูลวันเกิดใช้สำหรับรับสิทธิ์โบนัสวันเกิดปีละ 1 ครั้ง และไม่สามารถแก้ไขได้หลังกดยืนยัน
              </div>
              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">เลือกวันเกิด</label>
                <input
                  type="date"
                  value={tempBirth}
                  onChange={(e) => setTempBirth(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
                />
              </div>
            </div>
            <button
              onClick={() => {
                if (!tempBirth) {
                  showToast("กรุณาเลือกวันเกิด", "error");
                  return;
                }
                setBirthDate(tempBirth);
                setIsBirthModalOpen(false);
                showToast("ลงทะเบียนวันเกิดสำเร็จ รับสิทธิ์โบนัสวันเกิดเรียบร้อย!", "success");
              }}
              className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              ยืนยันวันเกิด
            </button>
          </div>
        </div>
      )}

      {/* 3.5 Modal: เพิ่มบัญชีธนาคาร */}
      {isAddBankModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddBankModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[420px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Landmark className="w-4 h-4 text-purple-400" />
                <span>เพิ่มบัญชีธนาคาร</span>
              </h3>
              <button onClick={() => setIsAddBankModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddBank} className="space-y-3">
              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">เลือกธนาคาร</label>
                <select
                  value={newBankCode}
                  onChange={(e) => setNewBankCode(e.target.value as any)}
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
                >
                  <option value="kbank">ธนาคาร กสิกรไทย (KBANK)</option>
                  <option value="scb">ธนาคาร ไทยพาณิชย์ (SCB)</option>
                  <option value="ktb">ธนาคาร กรุงไทย (KTB)</option>
                  <option value="bbl">ธนาคาร กรุงเทพ (BBL)</option>
                  <option value="bay">ธนาคาร กรุงศรีอยุธยา (BAY)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">เลขที่บัญชี</label>
                <input
                  type="text"
                  value={newAccountNumber}
                  onChange={(e) => setNewAccountNumber(e.target.value)}
                  placeholder="เช่น 090-0-00000-1"
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs font-mono outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">ชื่อบัญชี (ต้องตรงกับชื่อผู้สมัคร)</label>
                <input
                  type="text"
                  value={newAccountHolder}
                  onChange={(e) => setNewAccountHolder(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-3"
              >
                บันทึกบัญชีธนาคาร
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3.6 Modal: เพิ่มบัญชี True Wallet */}
      {isAddWalletModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddWalletModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[420px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-purple-400" />
                <span>เพิ่มบัญชี TrueMoney Wallet</span>
              </h3>
              <button onClick={() => setIsAddWalletModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddWallet} className="space-y-3">
              <div>
                <label className="text-xs text-zinc-400 font-bold block mb-1">เบอร์โทรศัพท์ TrueMoney (10 หลัก)</label>
                <input
                  type="tel"
                  maxLength={10}
                  value={newWalletPhone}
                  onChange={(e) => setNewWalletPhone(e.target.value)}
                  placeholder="เช่น 095-XXX-XXXX"
                  className="w-full h-11 px-3 rounded-xl bg-[#1b1b1b] border border-white/10 text-white text-xs font-mono outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl button-dark-purple text-sm font-extrabold cursor-pointer border-0 mt-3"
              >
                บันทึกข้อมูลทรูมันนี่
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3.7 Modal: เปลี่ยนบัญชีหลัก */}
      {isChangePrimaryModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsChangePrimaryModalOpen(false)} />
          <div className="m-dialog-panel relative z-10 w-full max-w-[420px] rounded-[24px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white">เลือกบัญชีหลักสำหรับถอนเงิน</h3>
              <button onClick={() => setIsChangePrimaryModalOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {bankAccounts.map((b) => (
                <div
                  key={b.id}
                  onClick={() => handleSetPrimary(b.id)}
                  className={`p-3 rounded-xl bg-[#1b1b1b] flex items-center justify-between cursor-pointer border transition-all ${
                    b.isPrimary
                      ? "border-purple-500 bg-purple-950/20"
                      : "border-white/5 hover:border-purple-500/30"
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-white block">{b.bankName}</span>
                    <span className="text-xs text-zinc-400 font-mono block mt-0.5">{b.accountNumber}</span>
                  </div>
                  {b.isPrimary ? (
                    <span className="text-xs font-bold text-purple-300">บัญชีหลักปัจจุบัน</span>
                  ) : (
                    <span className="text-xs font-bold text-zinc-400 hover:text-white">เลือกบัญชีนี้</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Global Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => setIsLoginOpen(false)}
      />

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      <WalletModal
        isOpen={walletModal.isOpen}
        initialTab={walletModal.tab}
        initialSubTab={walletModal.subTab}
        onClose={() => setWalletModal({ isOpen: false })}
      />

      {/* 5. Floating Controls & Footer */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => alert("เชื่อมต่อฝ่ายบริการลูกค้า 24 ชั่วโมง")}
      />

      <Footer />
    </div>
  );
}
