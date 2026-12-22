"use client";

import { usePathname } from "@/lib/i18n/navigation";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";

import { useMemberPreview } from "@/app/hooks/api/memberPreview";
import { bangkokDay, weekDay, checkIn as recordDay, milestone } from "@/lib/api/memberPreview";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar, CheckCircle2, ChevronRight, Info, X } from "lucide-react";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useCheckIn } from "@/app/hooks/api/member";
import { claimCheckInDay, claimCheckInMilestone, type CheckInData } from "@/lib/api/checkIn";
import { useToastOptional } from "@/context/ToastContext";
import { useRequireAuthAction } from "@/app/hooks/useRequireAuthAction";
import { countCheckedInDays } from "@/lib/domain/checkIn";
import type { DailyCheckInDayReward } from "@/app/types/checkIn";
import { useT } from "@/lib/i18n/I18nProvider";
import { useFormat } from "@/lib/i18n/useFormat";
import { CheckInDayCard, type CheckInDayState } from "@/components/check-in/CheckInDayCard";
import { CheckInHeroArt, CheckInGemIcon } from "@/components/check-in/CheckInGemArt";
import { CheckInMilestoneTrack } from "@/components/check-in/CheckInMilestoneTrack";

const WEEKLY_MILESTONE_REWARD = 20;

/** ใน hub modal ส่ง dialog ผ่าน portal ไป body เพื่อให้อยู่เหนือ overlay (z-[85]) และไม่ติด stacking context */
function renderDialogLayer(embedded: boolean, node: React.ReactNode) {
  return embedded && typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

export function DailyCheckInPageContent({ embedded = false }: { embedded?: boolean }) {
  const t = useT("rewards");
  const checkIn = useCheckIn();

  return (
    <ResourceGate resource={checkIn} loadingLabel={t("checkIn.loading")} errorTitle={t("checkIn.loadError")}>
      {(data) => <CheckInView checkIn={data} embedded={embedded} />}
    </ResourceGate>
  );
}

/** เนื้อหาหลังโหลดเสร็จ — วันเริ่มต้นมาจาก API แล้วอัปเดตในเครื่องหลังกดรับ (เหมือน glass) */
function CheckInView({ checkIn, embedded }: { checkIn: CheckInData; embedded: boolean }) {
  const t = useT("rewards");
  const fmt = useFormat();
  const memberLayout = usePathname() !== "/";
  const { data, feature, update } = useMemberPreview();
  const [today, setToday] = useState(() => bangkokDay(Date.now()));
  useEffect(() => {
    if (!feature) return;
    const timer = window.setInterval(() => setToday(bangkokDay(Date.now())), 30000);
    return () => window.clearInterval(timer);
  }, [feature]);
  const [legacyRewards, setRewards] = useState<DailyCheckInDayReward[]>(checkIn.days);
  const rewards = feature ? checkIn.days.map((item): DailyCheckInDayReward => {
    const date = today - weekDay(today) + item.day;
    return { ...item, status: data.days.includes(date) ? "claimed" : date === today ? "today" : "locked" };
  }) : legacyRewards;
  const [claimSuccessCredits, setClaimSuccessCredits] = useState<number | null>(null);
  const [milestoneDay, setMilestoneDay] = useState<number | null>(null);
  const [legacyMilestones, setClaimedMilestones] = useState<number[]>([]);
  const claimedMilestones = feature ? data.milestones : legacyMilestones;
  const successPanel = useMemberDialog(claimSuccessCredits !== null, () => setClaimSuccessCredits(null));
  const milestonePanel = useMemberDialog(milestoneDay !== null, () => setMilestoneDay(null));
  const [claiming, setClaiming] = useState(false);
  const { showToast } = useToastOptional();
  const { requireAuth } = useRequireAuthAction();

  const checkedInCount = countCheckedInDays(rewards);
  const todayReward = rewards.find((d) => d.status === "today");
  const isTodayClaimed = !todayReward && checkedInCount > 0;
  const remainingForBonus = Math.max(0, 7 - checkedInCount);
  const weekProgress = Math.min(100, Math.max(10, (checkedInCount / 7) * 100));

  const handleClaim = async (dayNum?: number) => {
    const targetDay = dayNum ?? todayReward?.day;
    if (!targetDay || claiming) return;
    if (!requireAuth()) return;
    const reward = rewards.find((d) => d.day === targetDay);
    if (!reward || reward.status !== "today") return;
    const nextDay = reward.day + 1;
    setClaiming(true);
    const res = await claimCheckInDay({ day: reward.day, credits: reward.credits });
    setClaiming(false);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    if (feature) await update(state => recordDay(state, today, reward.credits));
    else setRewards((prev) =>
      prev.map((item) => {
        if (item.day === targetDay && item.status === "today") return { ...item, status: "claimed" };
        if (item.day === nextDay && item.status === "locked") return { ...item, status: "today" };
        return item;
      }),
    );
    setClaimSuccessCredits(reward.credits);
  };

  const days = rewards.map((r) => ({
    day: r.day,
    state: {
      day: t(r.labelKey),
      reward: r.credits,
      isWeekBonus: Boolean(r.isBigReward) || r.day === 7,
      isClaimed: r.status === "claimed",
      isToday: r.status === "today",
    } satisfies CheckInDayState,
  }));
  const milestones = checkIn.milestones.map((m) => ({ days: m.milestoneDay, reward: m.gemsReward }));
  const activeMilestone = milestones.find((m) => m.days === milestoneDay);
  const milestoneClaimed = activeMilestone ? claimedMilestones.includes(activeMilestone.days) : false;
  const totalDays = feature ? data.days.length : checkedInCount;
  const milestoneCanClaim = activeMilestone ? !milestoneClaimed && totalDays >= activeMilestone.days : false;

  const handleClaimMilestone = async () => {
    if (!activeMilestone || !milestoneCanClaim || claiming) return;
    if (!requireAuth()) return;
    setClaiming(true);
    const res = await claimCheckInMilestone({ milestoneDay: activeMilestone.days, gemsReward: activeMilestone.reward });
    setClaiming(false);
    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    if (feature) await update(state => milestone(state, activeMilestone.days, activeMilestone.reward));
    else setClaimedMilestones((prev) => [...prev, activeMilestone.days]);
    setMilestoneDay(null);
    setClaimSuccessCredits(activeMilestone.reward);
  };

  const rowTop = days.slice(0, 3);
  const rowBottom = days.slice(3, 7);

  return (
    <>
        <div className={memberLayout ? "member-content mx-auto w-full max-w-[500px]" : embedded ? "member-content" : "member-content lg:grid lg:grid-cols-2 lg:items-start lg:gap-8"}>
        <div>
        {/* หัวข้อ + ความคืบหน้าสัปดาห์ */}
        <section className="mt-2 mb-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-card)] bg-[var(--surface-2)] text-[var(--Main-Primary)]">
                <Calendar className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h1
                  className={`text-xl font-black tracking-wide text-white sm:text-2xl${embedded ? "" : " md:hidden"}`}
                >
                  {t("checkIn.title")}
                </h1>
                <p className="mt-0.5 text-xs text-zinc-400 sm:text-[13px]">{t("checkIn.subtitle")}</p>
                <p className="mt-1 text-xs font-medium text-zinc-300 sm:text-[13px]">
                  {t("checkIn.bonusBefore")}{" "}
                  <span className="font-extrabold text-white">{t("checkIn.bonusDays", { count: remainingForBonus })}</span>{" "}
                  {t("checkIn.bonusAfter")}{" "}
                  <span className="font-extrabold text-[var(--gold-300)]">{t("checkIn.bonusGems", { amount: WEEKLY_MILESTONE_REWARD })}</span>
                </p>
              </div>
            </div>
            <CheckInHeroArt />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)] p-px">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--gold-500)] via-[var(--gold-400)] to-[var(--Main-Primary)] transition-all duration-500"
                style={{ width: `${weekProgress}%` }}
              />
            </div>
            <span className="shrink-0 font-mono text-xs font-bold text-zinc-300 sm:text-sm">
              <strong className="text-white">{checkedInCount}</strong> {t("checkIn.progressTotal", { total: 7 })}
            </span>
          </div>
        </section>

        {/* มือถือจัดกึ่งกลางแถวล่าง 3 วัน เดสก์ท็อปเรียง 7 วัน */}
        <section className={memberLayout ? "mb-4 grid grid-cols-8 gap-2 select-none sm:grid-cols-7 sm:gap-1 [&>div>*]:col-span-2 sm:[&>div>*]:col-span-1 [&>div:nth-child(2)>:nth-child(2)]:col-start-2 sm:[&>div:nth-child(2)>:nth-child(2)]:col-start-auto" : "mb-4 space-y-2 select-none"} aria-label={t("checkIn.desktop.progressAria")}>
          <div className={memberLayout ? "contents" : "grid grid-cols-3 gap-2"}>
            {rowTop.map((item) => (
              <CheckInDayCard singleControl={memberLayout} key={item.day} item={item.state} onClaim={() => handleClaim(item.day)} />
            ))}
          </div>
          <div className={memberLayout ? "contents" : "grid grid-cols-4 gap-2"}>
            {rowBottom.map((item) => (
              <CheckInDayCard singleControl={memberLayout} key={item.day} item={item.state} onClaim={() => handleClaim(item.day)} />
            ))}
          </div>
        </section>

        </div>
        <div>
        <section className="mb-4 lg:mt-2">
          <CheckInMilestoneTrack milestones={milestones} streakDays={totalDays} onSelect={setMilestoneDay} />
        </section>

        <section className="pb-3">
          <button
            type="button"
            onClick={() => handleClaim()}
            disabled={isTodayClaimed || claiming} aria-busy={claiming}
            className={`cta-w-lg flex h-12 w-full items-center justify-center gap-2 rounded-full border-0 text-[15px] font-extrabold transition-transform ${
              isTodayClaimed
                ? "cursor-not-allowed bg-[var(--member-control)] text-[var(--member-secondary)]"
                : "gold-tab gold-tab--cta m-press cursor-pointer active:scale-[0.98]"
            }`}
          >
            {isTodayClaimed ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span>{t("checkIn.claimedToday")}</span>
              </>
            ) : (
              <>
                <span>{t("checkIn.claimToday")}</span>
                <ChevronRight className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </>
            )}
          </button>
        </section>

        {!feature && <section className="my-2 rounded-[var(--radius-card)] dialog-surface p-3.5 text-xs text-zinc-400 sm:p-4">
          <div className="flex items-center gap-1.5 pb-1 text-xs font-bold text-zinc-300">
            <Info className="h-3.5 w-3.5 text-[var(--Main-Primary)]" aria-hidden="true" />
          </div>
          <ul className="list-inside list-disc space-y-1 text-[11px] sm:text-xs">
            {checkIn.terms.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>}
        </div>
        </div>

      {claimSuccessCredits !== null && renderDialogLayer(embedded, (
        <div
          className={`fixed inset-0 ${"z-[100]"} flex animate-fade-in items-center justify-center bg-black/75 p-4 select-none`}
          role="dialog"
          aria-modal="true"
          ref={successPanel} aria-labelledby="checkin-success-title"
        >
          <div className="m-dialog-panel relative w-full max-w-[340px] rounded-[24px] border-0 p-6 text-center animate-scale-up">
            <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full" style={{ background: "linear-gradient(135deg, var(--t-ga, var(--primary-start)), var(--t-gb, var(--primary-end)))" }}>
              <CheckInGemIcon className="relative h-14 w-14" />
            </div>

            <h3 id="checkin-success-title" className="text-lg font-black text-white">{t("checkIn.success.title")}</h3>
            <p className="mt-1 text-xs text-zinc-400">{t("checkIn.success.descBefore")} {fmt.gems(claimSuccessCredits)} {t("checkIn.success.descAfter")}</p>

            <div className="my-3 rounded-[var(--radius-card)] dialog-surface p-3">
              <span className="font-mono text-2xl font-black text-display-accent">+{t("checkIn.milestoneGems", { amount: claimSuccessCredits })}</span>
            </div>

            <button
              type="button"
              onClick={() => setClaimSuccessCredits(null)}
              className="gold-tab gold-tab--cta m-press mt-4 h-11 w-full cursor-pointer rounded-full border-0 text-sm font-extrabold active:scale-[0.98]"
            >
              {t("actions.ok")}
            </button>
          </div>
        </div>
      ))}

      {activeMilestone && renderDialogLayer(embedded, (
        <div
          className={`fixed inset-0 ${"z-[100]"} flex animate-fade-in items-center justify-center bg-black/75 p-4 select-none`}
          role="dialog"
          aria-modal="true"
          ref={milestonePanel} aria-labelledby="checkin-milestone-title"
        >
          <div className="m-dialog-panel relative w-full max-w-[340px] rounded-[24px] border-0 p-6 text-center animate-scale-up">
            <button
              type="button"
              onClick={() => setMilestoneDay(null)}
              aria-label={t("actions.close")}
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-[var(--bg-surface-2)] text-zinc-400 transition-colors hover:bg-[var(--surface-4)] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center">
              <CheckInGemIcon variant="bundle" className="relative h-16 w-16" />
            </div>
            <h3 id="checkin-milestone-title" className="text-lg font-black text-white">
              {t("checkIn.milestoneDialog.title", { days: activeMilestone.days })}
            </h3>
            <div className="my-3 rounded-[var(--radius-card)] dialog-surface p-3">
              <span className="font-mono text-2xl font-black text-display-accent">
                {t("checkIn.milestoneGems", { amount: activeMilestone.reward })}
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              {t("checkIn.milestoneDialog.progress", { done: totalDays, total: activeMilestone.days })}
            </p>
            <button
              type="button"
              disabled={!milestoneCanClaim || claiming} aria-busy={claiming}
              onClick={handleClaimMilestone}
              className={`mt-4 h-11 w-full rounded-full border-0 text-sm font-extrabold ${
                milestoneCanClaim
                  ? "gold-tab gold-tab--cta m-press cursor-pointer active:scale-[0.98]"
                  : "cursor-not-allowed bg-[var(--member-control)] text-[var(--member-secondary)]"
              }`}
            >
              {milestoneClaimed
                ? t("checkIn.milestoneDialog.claimed")
                : milestoneCanClaim
                  ? t("checkIn.milestoneDialog.claim")
                  : t("checkIn.milestoneDialog.daysLeft", { count: activeMilestone.days - totalDays })}
            </button>
          </div>
        </div>
      ))}

    </>
  );
}
