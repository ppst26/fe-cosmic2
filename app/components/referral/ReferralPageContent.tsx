"use client";

import React, { useMemo, useState } from "react";
import { useLocale, usePathname } from "@/lib/i18n/navigation";
import { referralProgram } from "@/lib/api/memberPreview";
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
import { useToast } from "@/context/ToastContext";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import {
  usePrefetchReferralTabs,
  useReferralEarnings,
  useReferralOverview,
  useReferralUsers,
} from "@/app/hooks/api/member";
import { useUrlTab } from "@/app/hooks/useUrlTab";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { LoginPrompt } from "@/app/components/ui/LoginPrompt";
import { claimReferralEarnings, type ReferralEarningsData, type ReferralOverviewData } from "@/lib/api/referral";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";
import type { ReferralEarningPeriodId } from "@/app/types/referral";
import { buildReferralLink, filterReferralEarningHistoryByPeriod } from "@/lib/domain/referral";
import { formatReferralCurrency, formatReferralEarningDateTime, formatReferralRegisteredAt } from "@/lib/format";
import { REFERRAL_EARNING_PAGE_SIZE, REFERRAL_USERS_PAGE_SIZE } from "@/lib/uiConstants";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";

type ReferralTab = "overview" | "earning" | "users";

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
    "px-3 py-1 rounded-lg bg-[var(--bg-surface-2)] text-xs font-bold text-zinc-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";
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


export function ReferralPageContent({ embedded = false }: { embedded?: boolean }) {
  const t = useT("referral");
  const overview = useReferralOverview();
  usePrefetchReferralTabs();

  return (
    <div className="space-y-4">
      <ResourceGate
        resource={overview}
        loadingLabel={t("status.overviewLoading")}
        errorTitle={t("status.overviewError")}
        idleFallback={
          <LoginPrompt title={t("loginPrompt.title")} description={t("loginPrompt.description")} />
        }
      >
        {(data) => <ReferralContent overview={data} embedded={embedded} />}
      </ResourceGate>
    </div>
  );
}

function ReferralContent({ overview, embedded }: { overview: ReferralOverviewData; embedded: boolean }) {
  const t = useT("referral");
  const fmt = useFormat();
  const { showToast } = useToast();
  const { requireAuth } = useRequireAuthAction();
  const resource = useReferralEarnings();
  const feature = usePathname() !== "/";
  const locale = useLocale();
  const en = locale === "en";
  const wallet = useMemberWallet();
  const claim = wallet.rewards.data.events.find(row => row.id === "referral");
  const earnings = claim && resource.data ? {
    ...resource, data: { ...resource.data, summary: {
      ...resource.data.summary, bonusClaimableThb: 0,
      bonusReceivedThb: resource.data.summary.bonusReceivedThb + claim.credits,
    } },
  } : resource;
  const [claimingEarnings, setClaimingEarnings] = useState(false);

  /** รับรายได้แนะนำเพื่อน — claimReferralEarnings (mock → POST /api/referral/claim) แล้วรีเซ็ตยอดที่รับได้ */
  const handleClaimEarnings = async (data: ReferralEarningsData) => {
    if (claimingEarnings || data.summary.bonusClaimableThb <= 0 || (feature && data.summary.bonusClaimableThb < referralProgram.minimum)) return;
    if (!requireAuth()) return;
    setClaimingEarnings(true);
    const res = await claimReferralEarnings({ claimableThb: data.summary.bonusClaimableThb });
    setClaimingEarnings(false);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    if (wallet.rewards.feature) {
      await wallet.rewards.update(state => ({ ...state, credits: state.credits + data.summary.bonusClaimableThb }), "referral", "referral");
      showToast(en ? "Credits added to your wallet" : "รับเครดิตเข้ากระเป๋าแล้ว", "success");
      return;
    }
    earnings.setData({ ...data, summary: { ...data.summary, ...(feature && { bonusReceivedThb: data.summary.bonusReceivedThb + data.summary.bonusClaimableThb }), bonusClaimableThb: 0 } });
    wallet.refresh();
  };
  const users = useReferralUsers();

  // embedded: แท็บเป็น local state ไม่เขียน URL
  const initialTab = feature ? "overview" : "earning";
  const [urlTab, setUrlTab] = useUrlTab<ReferralTab>("tab", feature
    ? value => value === "users" ? value : "overview"
    : parseReferralTab, initialTab);
  const [localTab, setLocalTab] = useState<ReferralTab>(initialTab);
  const tab = embedded ? localTab : urlTab;
  const setTab = embedded ? setLocalTab : setUrlTab;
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

  const stats = (
        <div className={feature ? "grid gap-2 text-center max-sm:[&>div]:flex max-sm:[&>div]:flex-wrap max-sm:[&>div]:items-center max-sm:[&>div]:justify-between sm:grid-cols-3 sm:gap-3 sm:[&>div]:flex sm:[&>div]:min-h-[104px] sm:[&>div]:flex-col sm:[&>div]:justify-center sm:[&>div>span]:text-sm sm:[&>div>span:last-child]:text-xl" : "grid gap-2 text-center max-sm:[&>div]:flex max-sm:[&>div]:flex-wrap max-sm:[&>div]:items-center max-sm:[&>div]:justify-between sm:grid-cols-3"}>
          <div className="rounded-xl bg-[var(--bg-surface-2)] p-2.5">
            <span className="text-[10px] font-bold text-zinc-400 block">{t("stats.friends")}</span>
            <span className="cosmic-value cosmic-value--emphasis text-sm font-black font-mono">
              {fmt.people(overview.stats.friendsCount)}
            </span>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface-2)] p-2.5">
            <span className="text-[10px] font-bold text-zinc-400 block">{feature ? (en ? "Link clicks" : "คลิกลิงก์") : t("stats.totalTurnover")}</span>
            <span className="cosmic-value cosmic-value--emphasis text-sm font-black font-mono">
              {feature ? referralProgram.clicks : formatReferralCurrency(overview.stats.totalTurnoverThb)}
            </span>
          </div>
          <div className="rounded-xl bg-[var(--bg-surface-2)] p-2.5">
            <span className="text-[10px] font-bold text-zinc-400 block">{t("stats.totalEarnings")}</span>
            <span className="cosmic-value cosmic-value--reward text-sm font-black font-mono">
              {feature ? fmt.credits(overview.stats.totalEarningsThb) : formatReferralCurrency(overview.stats.totalEarningsThb)}
            </span>
          </div>
        </div>
  );

  const tabBtn = (active: boolean) =>
    `!h-10 !min-w-0 !gap-0 !px-1.5 !py-0 whitespace-nowrap text-center !rounded-xl !text-[11px] min-[400px]:!text-xs sm:!text-[13px] !font-semibold transition-colors cursor-pointer border-0 active:scale-95 ${
      active ? "button-dark-purple" : "bg-transparent text-zinc-400 hover:text-white"
    }`;

  return (
    <>
      {feature && (
        <div role="tablist" aria-label={t("tabs.ariaLabel")} className="mb-4 dialog-tabs grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[var(--bg-surface)]">
          {(["overview", "users"] as const).map(id => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={tabBtn(tab === id)}>
              {t(`tabs.${id}`)}
            </button>
          ))}
        </div>
      )}
      <div className={embedded || feature ? "member-content space-y-4" : "member-content space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0"}>
      {(!feature || tab === "overview") && <div className="space-y-4">
      {/* B. HERO CARD */}
      <div className="relative surface rounded-[var(--radius-panel)] p-4 sm:p-5 overflow-hidden">

        {!feature && <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0 pr-1">
            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
              {t("promo.title")}
            </h2>

            <p className="text-xs sm:text-[13px] text-zinc-300 font-medium mt-1.5 leading-relaxed">
              {t("promo.description")}
            </p>

            {topRate && (
              <div className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-full primary-badge text-[11px] font-extrabold">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {topRate} {t("tiers.rateHint")}
                </span>
              </div>
            )}
          </div>

          <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 -mr-2 -mt-2">
            <Image
              src="/menu-icon/refferal.webp"
              alt={t("promo.ariaLabel")}
              fill
              priority
              className="object-contain transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>}

        <div className="relative z-10 pt-1">
          <span className="text-xs font-bold text-zinc-400 block mb-1.5">{t("link.title")}</span>

          <div className="referral-link-well referral-link-well--loose focus-within:border-[color-mix(in_srgb,var(--focus-ring)_45%,var(--border-subtle))] transition-colors">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="referral-link-well__input px-2.5 sm:text-[13px] font-mono truncate select-all"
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
                <><Copy className="w-3.5 h-3.5" />{feature && (locale === "en" ? "Copy" : "คัดลอก")}</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* C. CARD: รายได้จากเครือข่าย */}
      <div className="rounded-[var(--radius-panel)] surface p-4 sm:p-5 space-y-3.5">
        <div className="text-center pb-0.5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--bg-surface-2)] text-xs sm:text-sm font-black text-white tracking-wide">
            {t("stats.title")}
          </span>
        </div>

        {feature && stats}
        <ResourceGate
          resource={earnings}
          loadingLabel={t("status.earningsLoading")}
          errorTitle={t("status.earningsError")}
        >
          {(data) => (
            <div className="rounded-2xl bg-[var(--bg-nav)] p-3.5 sm:p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[11px] sm:text-xs font-bold text-zinc-400 block">
                  {t("earning.claimableIncome")}
                </span>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="cosmic-value cosmic-value--reward text-2xl sm:text-3xl font-black font-mono tracking-tight">
                    {feature ? fmt.credits(data.summary.bonusClaimableThb) : formatReferralCurrency(data.summary.bonusClaimableThb)}
                  </span>
                  <button
                    type="button"
                    onClick={earnings.refresh}
                    className={`text-zinc-400 hover:text-white transition-colors p-1 bg-transparent border-0 cursor-pointer ${
                      earnings.isRefreshing ? "animate-spin" : ""
                    }`}
                    title="refresh"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>
                {feature && <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  {en ? "Available from " : "รับได้เมื่อถึง "}{fmt.credits(referralProgram.minimum)}
                  {en ? " · Total claimed " : " · รับสะสม "}{fmt.credits(data.summary.bonusReceivedThb)}
                </p>}
              </div>

              <button
                type="button"
                disabled={claimingEarnings || data.summary.bonusClaimableThb <= 0 || (feature && data.summary.bonusClaimableThb < referralProgram.minimum)}
                onClick={() => void handleClaimEarnings(data)}
                className="button-dark-purple shrink-0 whitespace-nowrap py-2.5 px-4 sm:px-5 rounded-xl text-xs sm:text-[13px] font-extrabold flex items-center gap-1.5 border-0 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>{t("earning.claim")}</span>
              </button>
            </div>
          )}
        </ResourceGate>

        {!feature && stats}
        {feature ? (
          <section className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
            <h3 className="font-extrabold">{t("tiers.title")}</h3>
            <p>{t("tiers.description")}</p>
            <div className="grid grid-cols-2 gap-3">
              {referralProgram.tiers.map(tier => (
                <div key={tier.level} className="p-3 rounded-2xl dialog-surface space-y-1">
                  <strong>{en ? "Level " : "ชั้น "}{tier.level}</strong>
                  <p>{fmt.people(tier.level === 2 ? overview.stats.friendsCount : 0)}</p>
                  <p>{en ? "Loss rebate " : "คืนยอดเสีย "}{tier.loss}%</p>
                  <p>{en ? "Turnover " : "ยอดเล่น "}{tier.turnover}%</p>
                </div>
              ))}
            </div>
            <h3 className="font-extrabold">{t("steps.title")}</h3>
              {overview.steps.map((step, index) => (
                <div key={step.id} className="p-3 rounded-2xl dialog-surface space-y-1">
                  <span className="font-black text-display-accent block">
                    {String(index + 1).padStart(2, "0")} {t(step.labelKey)}
                  </span>
                </div>
              ))}

          </section>
        ) : (
        <div
          onClick={() => setIsGuideModalOpen(true)}
          className="rounded-xl bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-2)] p-3 flex items-center justify-between cursor-pointer transition-colors"
        >
          <span className="text-xs sm:text-[13px] font-extrabold text-white">{t("steps.title")}</span>
          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
        )}
      </div>

      </div>}
      {tab !== "overview" && <div className="space-y-4">
      {!feature &&
      <div className="dialog-tabs grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[var(--bg-surface)]">
        <button type="button" onClick={() => setTab("earning")} className={tabBtn(tab === "earning")}>
          {t("tabs.earning")}
        </button>
        <button type="button" onClick={() => setTab("users")} className={tabBtn(tab === "users")}>
          {t("tabs.users")}
        </button>
      </div>}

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
                <div className="rounded-[var(--radius-panel)] surface overflow-hidden">
                  <div className="data-heading grid grid-cols-2 px-4 py-3 text-xs font-black text-zinc-300">
                    <div className="text-left">{feature && !en ? "ชื่อผู้ใช้" : "Username"}</div>
                    <div className="text-right">{t("users.registeredAt")}</div>
                  </div>
                  {pageRows.length > 0 ? (
                    <div className="data-rows">
                      {pageRows.map((row) => (
                        <div
                          key={row.id}
                          className="grid grid-cols-2 gap-2 px-4 py-3.5 items-center [overflow-wrap:anywhere] hover:bg-[var(--bg-surface)] transition-colors text-xs"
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

      </div>}
      </div>

      {/* Modal: วิธีการสร้างเครือข่าย */}
      {isGuideModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 select-none animate-fade-in">
          <div
            className="fixed inset-0 bg-black/80"
            onClick={() => setIsGuideModalOpen(false)}
          />
          <div className="m-dialog-panel relative z-10 w-full max-w-[440px] max-h-[90vh] overflow-y-auto rounded-[26px] border-0 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-zinc-400" />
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
                <div key={step.id} className="p-3 rounded-2xl dialog-surface space-y-1">
                  <span className="font-black text-display-accent block">
                    {index + 1}. {t(step.labelKey)}
                  </span>
                </div>
              ))}
              {overview.tiers.map((tier) => (
                <div key={tier.id} className="p-3 rounded-2xl dialog-surface space-y-1">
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
      <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-zinc-400 mb-2">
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
        className="dialog-tabs grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[var(--bg-surface)]"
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
      <div className="rounded-[20px] surface p-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-zinc-400 block">{t("earning.networkIncomePeriod")}</span>
          <span className="cosmic-value cosmic-value--reward text-2xl sm:text-3xl font-black font-mono tracking-tight block mt-0.5">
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

        <div className="rounded-[var(--radius-panel)] surface overflow-hidden">
          <div className="data-heading grid grid-cols-2 px-4 py-3 text-xs font-black text-zinc-300">
            <div className="text-left">{t("earning.date")}</div>
            <div className="text-right">{t("earning.bonusAmount")}</div>
          </div>

          {pageRows.length > 0 ? (
            <div className="data-rows">
              {pageRows.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-2 gap-2 px-4 py-3.5 items-center [overflow-wrap:anywhere] hover:bg-[var(--bg-surface)] transition-colors text-xs"
                >
                  <div className="text-left font-mono text-zinc-400">
                    {formatReferralEarningDateTime(item.occurredAt)}
                  </div>
                  <div className="text-right font-mono font-black cosmic-value cosmic-value--success">
                    +{formatReferralCurrency(item.amountThb)}
                  </div>
                </div>
              ))}

              <div className="data-heading grid grid-cols-2 px-4 py-3 text-xs font-black text-white">
                <div className="text-left text-zinc-300">
                  {t("pagination.showing", {
                    start: (current - 1) * REFERRAL_EARNING_PAGE_SIZE + 1,
                    end: Math.min(current * REFERRAL_EARNING_PAGE_SIZE, filtered.length),
                    total: fmt.records(filtered.length),
                  })}
                </div>
                <div className="text-right font-mono cosmic-value cosmic-value--success">+{formatReferralCurrency(total)}</div>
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
