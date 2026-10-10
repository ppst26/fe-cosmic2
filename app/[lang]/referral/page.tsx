"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Copy,
  Check,
  RotateCw,
  ArrowRight,
  Sparkles,
  X,
  Flame,
  Inbox,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeaderBar, Footer, FloatingControls } from "@/components/layout";
import { ThemeCustomizerModal } from "@/components/ThemeCustomizerModal";
import { useAuthUI } from "@/context/AuthUIContext";
import { useDeposit } from "@/context/DepositContext";
import { useToast } from "@/context/ToastContext";
import {
  usePrefetchReferralTabs,
  useReferralEarnings,
  useReferralOverview,
  useReferralUsers,
} from "@/app/hooks/api/member";
import { useUrlTab } from "@/app/hooks/useUrlTab";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { LoginPrompt } from "@/app/components/ui/LoginPrompt";
import type { ReferralOverviewData } from "@/lib/api/referral";
import type { ReferralEarningPeriodId } from "@/app/types/referral";
import { buildReferralLink, filterReferralEarningHistoryByPeriod } from "@/lib/domain/referral";
import { formatReferralCurrency, formatReferralEarningDateTime, formatReferralRegisteredAt } from "@/lib/format";
import { REFERRAL_EARNING_PAGE_SIZE, REFERRAL_USERS_PAGE_SIZE } from "@/lib/uiConstants";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";

type ReferralTab = "earning" | "users";

const parseReferralTab = (value: string | null): ReferralTab => (value === "users" ? "users" : "earning");

const PERIODS: { id: ReferralEarningPeriodId; labelKey: "periods.all" | "periods.today" | "periods.lastWeek" | "periods.lastMonth" }[] = [
  { id: "all", labelKey: "periods.all" },
  { id: "today", labelKey: "periods.today" },
  { id: "week", labelKey: "periods.lastWeek" },
  { id: "month", labelKey: "periods.lastMonth" },
];

/** ปุ่มเปลี่ยนหน้าแบบเรียบ (ใช้ token ของ black-purple) */
function Pager({
  page,
  totalPages,
  onChange,
  label,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
  label: string;
}) {
  if (totalPages <= 1) return null;
  const btn =
    "px-3 py-1 rounded-lg bg-[#1b1b1b] text-xs font-bold text-zinc-300 border border-white/[0.06] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";
  return (
    <div className="flex items-center justify-center gap-3 py-3" role="navigation" aria-label={label}>
      <button type="button" className={btn} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ‹
      </button>
      <span className="text-xs font-mono text-zinc-400">
        {page} / {totalPages}
      </span>
      <button type="button" className={btn} disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        ›
      </button>
    </div>
  );
}

export default function ReferralPage() {
  const t = useT("referral");
  const overview = useReferralOverview();
  usePrefetchReferralTabs();

  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const { openLogin, openRegister } = useAuthUI();
  const { openDeposit, openWithdraw } = useDeposit();

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-white">
      <HeaderBar
        onOpenLogin={openLogin}
        onOpenRegister={openRegister}
        onOpenTheme={() => setIsThemeModalOpen(true)}
        onOpenDeposit={openDeposit}
        onOpenWithdraw={openWithdraw}
      />

      <main className="flex-1 w-full max-w-[560px] mx-auto px-3.5 sm:px-5 py-3 sm:py-5 space-y-4">
        <Breadcrumb
          items={[
            { label: "กิจกรรม", href: "/" },
            { label: "แชร์รับรายได้", href: "/referral" },
            { label: t("pageTitle") },
          ]}
          shareTitle={t("promo.title")}
        />

        <ResourceGate
          resource={overview}
          loadingLabel={t("status.overviewLoading")}
          errorTitle={t("status.overviewError")}
          idleFallback={
            <LoginPrompt title={t("loginPrompt.title")} description={t("loginPrompt.description")} />
          }
        >
          {(data) => <ReferralContent overview={data} />}
        </ResourceGate>
      </main>

      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        activeTheme="black-purple"
        onSelectTheme={() => setIsThemeModalOpen(false)}
      />

      <FloatingControls onOpenTheme={() => setIsThemeModalOpen(true)} onOpenChat={() => {}} />

      <Footer />
    </div>
  );
}

function ReferralContent({ overview }: { overview: ReferralOverviewData }) {
  const t = useT("referral");
  const fmt = useFormat();
  const { showToast } = useToast();
  const earnings = useReferralEarnings();
  const users = useReferralUsers();

  const [tab, setTab] = useUrlTab<ReferralTab>("tab", parseReferralTab, "earning");
  const [period, setPeriod] = useState<ReferralEarningPeriodId>("all");
  const [earningPage, setEarningPage] = useState(1);
  const [usersPage, setUsersPage] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  const referralLink = buildReferralLink(overview.refCode);
  const topRate = overview.tiers[0]?.rateLabel ?? "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      showToast(t("link.copied"), "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(t("link.copyFailed"), "error");
    }
  };

  const tabBtn = (active: boolean) =>
    `py-2 px-1 text-center rounded-xl text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer border-0 active:scale-95 ${
      active ? "button-dark-purple shadow-none" : "bg-transparent text-zinc-400 hover:text-white"
    }`;

  return (
    <>
      {/* B. HERO CARD */}
      <div className="relative rounded-[24px] bg-gradient-to-br from-[#1b1b1b] via-[#151515] to-[#121212] border border-white/[0.08] p-4 sm:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 bg-purple-600/15 rounded-full filter blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-600/10 rounded-full filter blur-xl pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0 pr-1">
            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
              {t("promo.title")}
            </h2>

            <p className="text-xs sm:text-[13px] text-zinc-300 font-medium mt-1.5 leading-relaxed">
              {t("promo.description")}
            </p>

            {topRate && (
              <div className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-full bg-purple-400 border border-purple-500/30 text-[11px] font-extrabold text-[#26262a]">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {topRate} {t("tiers.rateHint")}
                </span>
              </div>
            )}
          </div>

          <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 -mr-2 -mt-2">
            <Image
              src="/assets/referral-money-bag.png"
              alt={t("promo.ariaLabel")}
              fill
              priority
              className="object-contain filter drop-shadow-[0_8px_20px_rgba(249,201,60,0.35)] transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <div className="relative z-10 pt-1">
          <span className="text-xs font-bold text-zinc-400 block mb-1.5">{t("link.title")}</span>

          <div className="flex items-center gap-2 rounded-2xl bg-[#0e0e0e]/90 p-1.5 border border-white/[0.06] focus-within:border-purple-500/50 transition-colors">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 bg-transparent px-2.5 text-xs sm:text-[13px] text-zinc-200 font-mono outline-none truncate select-all"
            />

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="button-dark-purple py-2 px-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer border-0 active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{t("link.copied")}</span>
                </>
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* C. CARD: รายได้จากเครือข่าย */}
      <div className="rounded-[22px] bg-[#151515] p-4 sm:p-5 border border-white/[0.04] space-y-3.5 shadow-sm">
        <div className="text-center pb-0.5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1b1b1b] border border-white/[0.06] text-xs sm:text-sm font-black text-white tracking-wide">
            {t("stats.title")}
          </span>
        </div>

        <ResourceGate
          resource={earnings}
          loadingLabel={t("status.earningsLoading")}
          errorTitle={t("status.earningsError")}
        >
          {(data) => (
            <div className="rounded-2xl bg-[#121212] p-3.5 sm:p-4 flex items-center justify-between border border-white/[0.04]">
              <div>
                <span className="text-[11px] sm:text-xs font-bold text-zinc-400 block">
                  {t("earning.claimableIncome")}
                </span>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                    {formatReferralCurrency(data.summary.bonusClaimableThb)}
                  </span>
                  <button
                    type="button"
                    onClick={earnings.refresh}
                    className={`text-zinc-400 hover:text-purple-300 transition-colors p-1 bg-transparent border-0 cursor-pointer ${
                      earnings.isRefreshing ? "animate-spin" : ""
                    }`}
                    title="refresh"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* glass ยังไม่มี API เคลมโบนัส → ปิดปุ่มไว้ ไม่จำลองการบันทึก */}
              <button
                type="button"
                disabled
                className="button-dark-purple py-2.5 px-4 sm:px-5 rounded-xl text-xs sm:text-[13px] font-extrabold flex items-center gap-1.5 border-0 opacity-45 cursor-not-allowed"
              >
                <span>{t("earning.claim")}</span>
              </button>
            </div>
          )}
        </ResourceGate>

        {/* สถิติเครือข่าย */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-[#1b1b1b] p-2.5 border border-white/[0.02]">
            <span className="text-[10px] font-bold text-zinc-400 block">{t("stats.friends")}</span>
            <span className="text-sm font-black text-white font-mono">
              {fmt.people(overview.stats.friendsCount)}
            </span>
          </div>
          <div className="rounded-xl bg-[#1b1b1b] p-2.5 border border-white/[0.02]">
            <span className="text-[10px] font-bold text-zinc-400 block">{t("stats.totalTurnover")}</span>
            <span className="text-sm font-black text-white font-mono">
              {formatReferralCurrency(overview.stats.totalTurnoverThb)}
            </span>
          </div>
          <div className="rounded-xl bg-[#1b1b1b] p-2.5 border border-white/[0.02]">
            <span className="text-[10px] font-bold text-zinc-400 block">{t("stats.totalEarnings")}</span>
            <span className="text-sm font-black text-display-accent font-mono">
              {formatReferralCurrency(overview.stats.totalEarningsThb)}
            </span>
          </div>
        </div>

        {/* วิธีการสร้างเครือข่าย */}
        <div
          onClick={() => setIsGuideModalOpen(true)}
          className="rounded-xl bg-[#1b1b1b] hover:bg-[#212121] p-3 flex items-center justify-between cursor-pointer transition-colors border border-white/[0.02]"
        >
          <span className="text-xs sm:text-[13px] font-extrabold text-white">{t("steps.title")}</span>
          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Tab: earning / users */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#161616] border border-white/[0.04]">
        <button type="button" onClick={() => setTab("earning")} className={tabBtn(tab === "earning")}>
          {t("tabs.earning")}
        </button>
        <button type="button" onClick={() => setTab("users")} className={tabBtn(tab === "users")}>
          {t("tabs.users")}
        </button>
      </div>

      {tab === "earning" ? (
        <ResourceGate
          resource={earnings}
          loadingLabel={t("status.earningsLoading")}
          errorTitle={t("status.earningsError")}
        >
          {(data) => (
            <EarningSection
              history={data.history}
              received={data.summary.bonusReceivedThb}
              period={period}
              setPeriod={(p) => {
                setPeriod(p);
                setEarningPage(1);
              }}
              page={earningPage}
              setPage={setEarningPage}
              tabBtn={tabBtn}
            />
          )}
        </ResourceGate>
      ) : (
        <ResourceGate
          resource={users}
          loadingLabel={t("status.usersLoading")}
          errorTitle={t("status.usersError")}
        >
          {(rows) => {
            const totalPages = Math.max(1, Math.ceil(rows.length / REFERRAL_USERS_PAGE_SIZE));
            const current = Math.min(usersPage, totalPages);
            const pageRows = rows.slice(
              (current - 1) * REFERRAL_USERS_PAGE_SIZE,
              current * REFERRAL_USERS_PAGE_SIZE,
            );
            return (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-white">{t("tabs.users")}</h3>
                  <span className="text-xs font-bold text-zinc-400">{fmt.people(rows.length)}</span>
                </div>
                <div className="rounded-[22px] bg-[#151515] overflow-hidden border border-white/[0.04] shadow-sm">
                  <div className="grid grid-cols-2 bg-[#1b1b1b] px-4 py-3 text-xs font-black text-zinc-300">
                    <div className="text-left">Username</div>
                    <div className="text-right">{t("users.registeredAt")}</div>
                  </div>
                  {pageRows.length > 0 ? (
                    <div className="divide-y divide-white/[0.04]">
                      {pageRows.map((row) => (
                        <div
                          key={row.id}
                          className="grid grid-cols-2 px-4 py-3.5 items-center hover:bg-[#191919] transition-colors text-xs"
                        >
                          <div className="text-left font-extrabold text-white">{row.username}</div>
                          <div className="text-right font-mono text-zinc-400">
                            {formatReferralRegisteredAt(row.registeredAt)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState text={t("users.empty")} />
                  )}
                  <Pager
                    page={current}
                    totalPages={totalPages}
                    onChange={setUsersPage}
                    label={t("users.paginationAriaLabel")}
                  />
                </div>
              </div>
            );
          }}
        </ResourceGate>
      )}

      {/* Modal: วิธีการสร้างเครือข่าย */}
      {isGuideModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsGuideModalOpen(false)}
          />
          <div className="m-dialog-panel relative z-10 w-full max-w-[440px] max-h-[90vh] overflow-y-auto rounded-[26px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>{t("steps.title")}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
              {overview.steps.map((step, index) => (
                <div key={step.id} className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] space-y-1">
                  <span className="font-black text-display-accent block">
                    {index + 1}. {t(step.labelKey)}
                  </span>
                </div>
              ))}
              {overview.tiers.map((tier) => (
                <div key={tier.id} className="p-3 rounded-2xl bg-[#1b1b1b] border border-white/[0.04] space-y-1">
                  <span className="font-black text-display-accent block">
                    {t(tier.titleKey)} — {tier.rateLabel} {t(tier.rateHintKey)}
                  </span>
                  <p className="text-zinc-300">{t(tier.subtitleKey)}</p>
                </div>
              ))}
              <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-zinc-300">
                {overview.checks.map((line) => (
                  <li key={line} className="flex items-center gap-1.5">
                    <span className="text-emerald-400" aria-hidden="true">
                      ✓
                    </span>
                    {t(line)}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setIsGuideModalOpen(false)}
              className="w-full h-11 rounded-xl button-dark-purple text-xs sm:text-sm font-extrabold cursor-pointer border-0 mt-2"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="py-12 px-4 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
        <Inbox className="w-8 h-8 stroke-[1.5]" />
      </div>
      <span className="text-xs sm:text-sm font-bold text-zinc-400">{text}</span>
    </div>
  );
}

function EarningSection({
  history,
  received,
  period,
  setPeriod,
  page,
  setPage,
  tabBtn,
}: {
  history: import("@/app/types/referral").ReferralEarningHistoryRow[];
  received: number;
  period: ReferralEarningPeriodId;
  setPeriod: (p: ReferralEarningPeriodId) => void;
  page: number;
  setPage: (p: number) => void;
  tabBtn: (active: boolean) => string;
}) {
  const t = useT("referral");
  const fmt = useFormat();
  const filtered = useMemo(() => filterReferralEarningHistoryByPeriod(history, period), [history, period]);
  const total = useMemo(() => filtered.reduce((acc, r) => acc + r.amountThb, 0), [filtered]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / REFERRAL_EARNING_PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (current - 1) * REFERRAL_EARNING_PAGE_SIZE,
    current * REFERRAL_EARNING_PAGE_SIZE,
  );

  return (
    <>
      {/* TIME FILTER TABS */}
      <div
        className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#161616] border border-white/[0.04]"
        role="group"
        aria-label={t("periods.ariaLabel")}
      >
        {PERIODS.map((p) => (
          <button key={p.id} type="button" onClick={() => setPeriod(p.id)} className={tabBtn(period === p.id)}>
            {t(p.labelKey)}
          </button>
        ))}
      </div>

      {/* รายได้ตามช่วงเวลาที่เลือก */}
      <div className="rounded-[20px] bg-[#151515] p-4 flex items-center justify-between border border-white/[0.04] shadow-sm">
        <div>
          <span className="text-xs font-bold text-zinc-400 block">{t("earning.networkIncomePeriod")}</span>
          <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block mt-0.5">
            {formatReferralCurrency(total)}
          </span>
        </div>

        <div className="text-right">
          <span className="text-[11px] text-zinc-400 font-medium block">
            {t("earning.received", { amount: formatReferralCurrency(received) })}
          </span>
        </div>
      </div>

      {/* TABLE */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm sm:text-base font-extrabold text-white">{t("earning.historyTitle")}</h3>
        </div>

        <div className="rounded-[22px] bg-[#151515] overflow-hidden border border-white/[0.04] shadow-sm">
          <div className="grid grid-cols-2 bg-[#1b1b1b] px-4 py-3 text-xs font-black text-zinc-300">
            <div className="text-left">{t("earning.date")}</div>
            <div className="text-right">{t("earning.bonusAmount")}</div>
          </div>

          {pageRows.length > 0 ? (
            <div className="divide-y divide-white/[0.04]">
              {pageRows.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-2 px-4 py-3.5 items-center hover:bg-[#191919] transition-colors text-xs"
                >
                  <div className="text-left font-mono text-zinc-400">
                    {formatReferralEarningDateTime(item.occurredAt)}
                  </div>
                  <div className="text-right font-mono font-black text-display-accent">
                    +{formatReferralCurrency(item.amountThb)}
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-2 bg-[#131313] px-4 py-3 text-xs font-black text-white">
                <div className="text-left text-purple-300">
                  {t("pagination.showing", {
                    start: (current - 1) * REFERRAL_EARNING_PAGE_SIZE + 1,
                    end: Math.min(current * REFERRAL_EARNING_PAGE_SIZE, filtered.length),
                    total: fmt.records(filtered.length),
                  })}
                </div>
                <div className="text-right font-mono text-purple-300">+{formatReferralCurrency(total)}</div>
              </div>
            </div>
          ) : (
            <EmptyState text={t("earning.empty")} />
          )}
          <Pager
            page={current}
            totalPages={totalPages}
            onChange={setPage}
            label={t("earning.paginationAriaLabel")}
          />
        </div>
      </div>
    </>
  );
}
