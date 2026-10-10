"use client";

import React, { useState } from "react";
import Link from "@/lib/i18n/navigation";
import { Copy, Check, Edit3, ChevronRight, Landmark, Share2, Crown } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useToast } from "@/context/ToastContext";
import { useProfile } from "@/app/hooks/api/account";
import { useReferralOverview, useVipPlayer } from "@/app/hooks/api/member";
import { useUrlTab } from "@/app/hooks/useUrlTab";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { ProfileAvatarPicker } from "@/app/components/profile/ProfileAvatarPicker";
import { AVATAR_PRESETS, avatarPresetImageUrl } from "@/app/data/avatarPresets";
import { getVipRankTier } from "@/app/data/vipMockData";
import { getSignUpBankById, signUpCoverToneClass } from "@/app/data/signupMockData";
import { updateProfileAvatarPreset } from "@/lib/auth/client";
import { buildReferralLink } from "@/lib/domain/referral";
import { useT } from "@/lib/i18n/I18nProvider";

type ProfileTab = "info" | "bank";

const parseProfileTab = (value: string | null): ProfileTab => (value === "bank" ? "bank" : "info");

/** จัดรูปเลขบัญชีสำหรับแสดงผล (ตาม glass) */
function formatBankAccountForDisplay(accountNumber: string): string {
  const digits = accountNumber.replace(/\D/g, "");
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 4)}-${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  return digits || accountNumber;
}

/**
 * หน้าข้อมูลบัญชี (/profile/account) — ข้อมูลทั้งหมดอ่านจาก useProfile / useVipPlayer / useReferralOverview
 */
export default function ProfileAccountPage() {
  const { isLoading } = useAuth();
  const t = useT("profile");
  const profileResource = useProfile();
  const { setData: setProfile } = profileResource;
  const vipPlayer = useVipPlayer();
  const overview = useReferralOverview();
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);
  const { showToast } = useToast();

  // Tabs: "info" (ข้อมูลส่วนตัว) vs "bank" (บัญชีธนาคาร) — เก็บใน ?tab=
  const [activeTab, setActiveTab] = useUrlTab<ProfileTab>("tab", parseProfileTab, "info");

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Global overlays
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  const handleCopy = async (text: string, key: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(message, "success", 2500);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showToast(t("account.copyFailed"), "error");
    }
  };

  /** บันทึก avatar ผ่าน PATCH /api/auth/profile แล้วอัปเดต cache ของ useProfile (เหมือน glass) */
  const handleSelectAvatar = async (presetId: string) => {
    const updated = await updateProfileAvatarPreset(presetId);
    if (!updated) {
      showToast(t("avatar.saveFailed"), "error");
      return;
    }
    setProfile(updated);
  };

  const vipRankLabel = vipPlayer.data ? getVipRankTier(vipPlayer.data.currentRankId).label : "—";
  const refCode = overview.data?.refCode ?? null;
  const refLinkVal = refCode ? buildReferralLink(refCode) : null;

  const handleShareReferral = async () => {
    if (!refLinkVal) return;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ url: refLinkVal });
        return;
      } catch {
        // Fallback
      }
    }
    await handleCopy(refLinkVal, "ref-link", t("referralInvite.linkCopied"));
  };

  if (isLoading) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      {/* 1. Header Bar */}
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      {/* 2. Main Profile Content Container (Mobile-first 414px styled & centered desktop) */}
      <main className="flex-1 w-full max-w-[500px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-4">
        <Breadcrumb
          items={[
            { label: "หน้าหลัก", href: "/" },
            { label: activeTab === "info" ? t("account.tabs.personal") : t("account.tabs.bank") },
          ]}
          shareTitle="โปรไฟล์สมาชิก XGAMBET CTMX Legend Pro"
        />

        {/* Top Segmented Tabs: [ข้อมูลส่วนตัว]  [บัญชีธนาคาร] */}
        <div className="relative flex border-b border-white/[0.08] mb-1">
          <button
            type="button"
            onClick={() => setActiveTab("info")}
            className={`flex-1 py-3 text-center text-sm sm:text-base font-extrabold transition-all cursor-pointer border-0 relative ${
              activeTab === "info" ? "text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t("account.tabs.personal")}
            {activeTab === "info" && (
              <span className="absolute bottom-0 inset-x-6 sm:inset-x-12 h-[2.5px] bg-[#f9c93c] rounded-full shadow-[0_0_12px_rgba(249,201,60,0.8)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("bank")}
            className={`flex-1 py-3 text-center text-sm sm:text-base font-extrabold transition-all cursor-pointer border-0 relative ${
              activeTab === "bank" ? "text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t("account.tabs.bank")}
            {activeTab === "bank" && (
              <span className="absolute bottom-0 inset-x-6 sm:inset-x-12 h-[2.5px] bg-[#f9c93c] rounded-full shadow-[0_0_12px_rgba(249,201,60,0.8)]" />
            )}
          </button>
        </div>

        <ResourceGate
          resource={profileResource}
          loadingLabel={t("account.loading")}
          errorTitle={t("account.loadErrorTitle")}
        >
          {(profile) => {
            const bank = getSignUpBankById(profile.bankId);
            const bankMarkLabel = (bank?.label ?? profile.bankLabel).slice(0, 3);
            const bankToneClass = signUpCoverToneClass(bank?.coverTone ?? "emerald");
            const currentAvatarId = profile.avatarPresetId || AVATAR_PRESETS[0].id;

            return activeTab === "info" ? (
              <div className="space-y-4 animate-fade-in">
                {/* รูปโปรไฟล์ — แตะเพื่อเลือก preset */}
                <section className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAvatarPickerOpen(true)}
                    aria-label={t("avatar.change")}
                    className="rounded-full border-0 bg-transparent p-0 cursor-pointer ring-2 ring-[#f9c93c]/60"
                  >
                    <img
                      src={avatarPresetImageUrl(currentAvatarId, 160)}
                      alt=""
                      width={88}
                      height={88}
                      className="h-[88px] w-[88px] rounded-full object-cover"
                    />
                  </button>
                  <p className="text-xs text-zinc-500">{t("avatar.tapToChange")}</p>
                </section>
                <ProfileAvatarPicker
                  open={isAvatarPickerOpen}
                  onOpenChange={setIsAvatarPickerOpen}
                  currentPresetId={currentAvatarId}
                  onSelect={handleSelectAvatar}
                />

                {/* Card ข้อมูลบัญชีสมาชิก */}
                <div className="rounded-[22px] bg-[#151515] p-2.5 sm:p-3 border border-white/[0.04] space-y-2 shadow-sm">
                  {/* ยูสเซอร์เข้าเกม (memberId) */}
                  <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                      {t("account.gameUser")}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs sm:text-[13px] font-bold text-white font-mono">
                        {profile.memberId}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopy(profile.memberId, "username", t("account.gameUserCopied"))
                        }
                        className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                        title={t("account.copyGameUser")}
                      >
                        {copiedKey === "username" ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* รหัสผ่าน — glass ยังไม่มี API เปลี่ยนรหัสผ่าน จึง disable ปุ่มแก้ไข */}
                  <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                      {t("account.password")}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs sm:text-[13px] font-mono tracking-widest text-zinc-300">
                        ••••••
                      </span>
                      <button
                        type="button"
                        disabled
                        className="text-zinc-400 p-1 rounded-md bg-transparent border-0 opacity-40 cursor-not-allowed"
                        title={t("account.changePassword")}
                        aria-label={t("account.changePassword")}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* LINE — แสดงผลอย่างเดียว (ไม่มี API) */}
                  <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">LINE</span>
                    <span className="text-xs sm:text-[13px] font-medium text-zinc-400">—</span>
                  </div>

                  {/* VIP — ระดับจาก useVipPlayer */}
                  <Link
                    href="/vip"
                    className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between cursor-pointer hover:bg-[#212121] transition-colors no-underline"
                  >
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">VIP</span>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-black">
                        <Crown className="w-3.5 h-3.5 text-amber-400" />
                        <span>{vipRankLabel}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-400" />
                    </div>
                  </Link>
                </div>

                {/* Card ชวนเพื่อนรับโบนัส */}
                <div className="rounded-[22px] bg-[#151515] p-4 border border-white/[0.04] space-y-3 shadow-sm">
                  <h3 className="text-sm sm:text-base font-extrabold text-white">
                    {t("referralInvite.title")}
                  </h3>

                  {/* รหัสชวนเพื่อน */}
                  <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                      รหัสชวนเพื่อน
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs sm:text-[13px] font-bold text-white font-mono">
                        {refCode ?? "—"}
                      </span>
                      {refCode && (
                        <button
                          type="button"
                          onClick={() => void handleCopy(refCode, "ref-code", t("referralInvite.linkCopied"))}
                          className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
                          title={t("field.copy")}
                        >
                          {copiedKey === "ref-code" ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ลิงก์ชวนเพื่อน */}
                  <div className="rounded-xl bg-[#1b1b1b] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                      {t("referralInvite.linkLabel")}
                    </span>
                    <div className="flex items-center gap-2.5 max-w-[62%] sm:max-w-[70%]">
                      <span className="text-xs sm:text-[13px] font-medium text-zinc-300 font-mono truncate">
                        {refLinkVal ?? "—"}
                      </span>
                      {refLinkVal && (
                        <button
                          type="button"
                          onClick={() => void handleCopy(refLinkVal, "ref-link", t("referralInvite.linkCopied"))}
                          className="text-zinc-400 hover:text-purple-300 transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer shrink-0"
                          title={t("referralInvite.copyLink")}
                        >
                          {copiedKey === "ref-link" ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ปุ่ม: แชร์รับรายได้ */}
                  <div className="pt-1">
                    <button
                      type="button"
                      disabled={!refLinkVal}
                      onClick={handleShareReferral}
                      className="w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98 disabled:opacity-50"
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
            ) : (
              /* บัญชีธนาคาร — อ่านอย่างเดียวจาก ProfileUser (glass ไม่มี API เพิ่ม/เปลี่ยนบัญชี) */
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-[22px] bg-[#151515] p-3.5 sm:p-4 border border-white/[0.04] space-y-3 shadow-sm">
                  <div className="relative rounded-2xl bg-[#1b1b1b] p-3.5 flex items-center gap-3 border border-purple-500/50 ring-1 ring-purple-500/30">
                    <div
                      className={`w-11 h-11 rounded-full ${bankToneClass} flex items-center justify-center text-white shrink-0 shadow-sm`}
                      aria-hidden="true"
                    >
                      {bankMarkLabel ? (
                        <span className="text-xs font-medium uppercase">{bankMarkLabel}</span>
                      ) : (
                        <Landmark className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs sm:text-[13px] font-extrabold text-white block truncate leading-tight">
                        {profile.bankLabel}
                      </span>
                      <span className="text-sm sm:text-base font-black text-white font-mono tracking-wider block mt-0.5 leading-tight">
                        {formatBankAccountForDisplay(profile.bankAccountNumber)}
                      </span>
                      <span className="text-[11px] text-zinc-400 block truncate mt-0.5 leading-tight">
                        {profile.displayName}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          }}
        </ResourceGate>
      </main>

      {/* Global Modals */}
      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      {/* Floating Controls & Footer */}
      <FloatingControls
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenChat={() => {}}
      />

      <Footer />
    </div>
  );
}
