"use client";

import React, { useState } from "react";
import { PasswordDialog } from "./PasswordDialog";
import { useLogoutConfirm } from "@/app/hooks/useLogoutConfirm";
import Link, { useLocale, usePathname } from "@/lib/i18n/navigation";
import { Copy, Check, Edit3, ChevronRight, Landmark, Share2, Crown } from "lucide-react";
import { PageSubHeader } from "@/components/layout/PageSubHeader";
import { useDesktopHubModal } from "@/app/components/hub/DesktopHubModalProvider";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
import { useToast } from "@/context/ToastContext";
import { useProfile } from "@/app/hooks/api/account";
import { isMockMode } from "@/lib/api/mock";
import { memberRank } from "@/lib/api/memberPreview";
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

export function ProfileAccountPageContent({ embedded = false }: { embedded?: boolean }) {
  const t = useT("profile");
  const feature = usePathname() !== "/";
  const en = useLocale() === "en";
  const [passwordOpen, setPasswordOpen] = useState(false);
  const { openLogoutConfirm, LogoutConfirmDialog } = useLogoutConfirm();
  const profileResource = useProfile();
  const { setData: setProfile } = profileResource;
  const vipPlayer = useVipPlayer();
  const overview = useReferralOverview();
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);
  const { showToast } = useToast();

  // Tabs: "info" vs "bank" — หน้าปกติเก็บใน ?tab= · embedded เก็บเป็น local state (ไม่เขียน URL)
  const [urlTab, setUrlTab] = useUrlTab<ProfileTab>("tab", parseProfileTab, "info");
  const [localTab, setLocalTab] = useState<ProfileTab>("info");
  const activeTab = embedded ? localTab : urlTab;
  const setActiveTab = embedded ? setLocalTab : setUrlTab;
  const { openHub } = useDesktopHubModal();
  const NavLink = embedded ? HubNavLink : Link;

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  const vipRankLabel = feature && isMockMode() ? "VIP " + getVipRankTier(memberRank.currentRankId).vipLevel : vipPlayer.data ? getVipRankTier(vipPlayer.data.currentRankId).label : "—";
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


  return (
    <div className="member-content space-y-4">
      {!embedded && (
        <PageSubHeader title={t("account.title")} backHref="/" className="-mx-4 -mt-3 sm:-mx-5 sm:-mt-5 md:hidden" />
      )}

        {/* Top Segmented Tabs: [ข้อมูลส่วนตัว]  [บัญชีธนาคาร] */}
        <div className="dialog-tabs flex gap-1 rounded-[var(--radius-control)] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("info")}
            aria-pressed={activeTab === "info"}
            className="flex-1 rounded-lg py-2.5 text-sm font-semibold text-[var(--text-secondary)] cursor-pointer"
          >
            {t("account.tabs.personal")}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("bank")}
            aria-pressed={activeTab === "bank"}
            className="flex-1 rounded-lg py-2.5 text-sm font-semibold text-[var(--text-secondary)] cursor-pointer"
          >
            {t("account.tabs.bank")}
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
                    className="rounded-full border-0 bg-transparent p-0 cursor-pointer ring-2 ring-purple-400/60"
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
                <div className="rounded-[22px] surface p-2.5 sm:p-3 space-y-2">
                  {/* ยูสเซอร์เข้าเกม (memberId) */}
                  <div className="rounded-xl bg-[var(--bg-surface-2)] p-3 flex items-center justify-between">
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
                        className="text-zinc-400 hover:text-white transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer"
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
                  <div className="rounded-xl bg-[var(--bg-surface-2)] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">
                      {t("account.password")}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs sm:text-[13px] font-mono tracking-widest text-zinc-300">
                        ••••••
                      </span>
                      <button
                        type="button"
                        disabled={!feature}
                        onClick={() => setPasswordOpen(true)}
                        className="text-zinc-400 p-1 rounded-md bg-transparent border-0 disabled:opacity-40 disabled:cursor-not-allowed"
                        title={t("account.changePassword")}
                        aria-label={t("account.changePassword")}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {feature && <NavLink href="/transactions" className="flex items-center justify-between rounded-[var(--radius-card)] bg-[var(--bg-surface-2)] p-3 text-sm">
                    <span>{en ? "Transaction history" : "ประวัติธุรกรรม"}<small className="block text-[var(--text-secondary)]">{en ? "Deposits · Withdrawals · Bets" : "ฝาก · ถอน · เดิมพัน"}</small></span><ChevronRight size={18}/>
                  </NavLink>}
                  {feature && <button type="button" className="flex w-full items-center justify-between gap-2 rounded-[var(--radius-card)] bg-[var(--bg-surface-2)] p-3 text-sm" onClick={() => openHub("held")}>
                    {en ? "Held funds" : "ยอดเงินค้าง"}<span className="ml-auto">{isMockMode() ? "฿ 0.00" : "—"}</span><ChevronRight size={18}/>
                  </button>}
                  {!feature && (
                  <div className="rounded-xl bg-[var(--bg-surface-2)] p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">LINE</span>
                    <span className="text-xs sm:text-[13px] font-medium text-zinc-400">—</span>
                  </div>)}

                  {/* VIP — ระดับจาก useVipPlayer */}
                  <NavLink
                    href="/vip"
                    className="rounded-xl bg-[var(--bg-surface-2)] p-3 flex items-center justify-between cursor-pointer hover:bg-[var(--bg-surface-2)] transition-colors no-underline"
                  >
                    <span className="text-xs sm:text-[13px] font-bold text-zinc-300">VIP</span>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--member-card)] text-zinc-300 text-xs font-black">
                        <Crown className="w-3.5 h-3.5 text-amber-400" />
                        <span>{vipRankLabel}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-400" />
                    </div>
                  </NavLink>
                </div>

                {/* Card ชวนเพื่อนรับโบนัส */}
                <div className="rounded-[22px] surface p-4 space-y-3">
                  <h3 className="text-sm sm:text-base font-extrabold text-white">
                    {t("referralInvite.title")}
                  </h3>

                  {feature && <p className="text-sm text-[var(--text-secondary)]">{en ? "Share your link and earn a share of your friends’ turnover." : "แชร์ลิงก์ให้เพื่อนสมัคร รับส่วนแบ่งรายได้จากยอดเล่น"}</p>}
                  {/* ลิงก์ชวนเพื่อน */}
                  <div className="rounded-xl bg-[var(--bg-surface-2)] p-3 flex items-center justify-between">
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
                          className="text-zinc-400 hover:text-white transition-colors p-1 rounded-md bg-transparent border-0 cursor-pointer shrink-0"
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
                      className="cta-w-md w-full h-12 rounded-xl button-dark-purple flex items-center justify-center gap-2 text-sm sm:text-[15px] font-extrabold cursor-pointer border-0 active:scale-98 disabled:opacity-50"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{feature && en ? "Share referral link" : "แชร์รับรายได้"}</span>
                    </button>
                  </div>

                  {/* ลิงก์ไปหน้ารายได้จากเครือข่าย */}
                  <div className="text-center pt-1">
                    <NavLink
                      href="/referral"
                      className="text-xs font-bold text-zinc-300 hover:text-white transition-colors no-underline inline-flex items-center gap-1"
                    >
                      <span>ดูรายงานและถอนรายได้เครือข่าย</span>
                      <span>➔</span>
                    </NavLink>
                  </div>
                </div>
              </div>
            ) : (
              /* บัญชีธนาคาร — อ่านอย่างเดียวจาก ProfileUser (glass ไม่มี API เพิ่ม/เปลี่ยนบัญชี) */
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-[22px] surface p-3.5 sm:p-4 space-y-3">
                  <div className="relative rounded-2xl bg-[var(--bg-surface-2)] p-3.5 flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-full bg-[var(--member-card)] ${bankToneClass} flex items-center justify-center text-[var(--text-primary)] shrink-0`}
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
                        {feature ? "•••• " + profile.bankAccountNumber.replace(/\D/g, "").slice(-4) : formatBankAccountForDisplay(profile.bankAccountNumber)}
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
        {feature && <>
          <button className="member-logout w-full rounded-[var(--radius-control)] p-3" onClick={openLogoutConfirm}>{en ? "Log out" : "ออกจากระบบ"}</button>
          {passwordOpen && <PasswordDialog close={() => setPasswordOpen(false)}/>}
          <LogoutConfirmDialog/>
        </>}
    </div>
  );
}
