import { Gift, Lock } from "lucide-react";
import { useT } from "@/lib/i18n/I18nProvider";

export type CheckInMilestone = {
  days: number;
  reward: number;
};

type CheckInMilestoneTrackProps = {
  milestones: CheckInMilestone[];
  streakDays: number;
  onSelect?: (days: number) => void;
};

/** แถบรางวัลสะสม 7 / 14 / 21 / 28 วัน */
export function CheckInMilestoneTrack({ milestones, streakDays, onSelect }: CheckInMilestoneTrackProps) {
  const t = useT("rewards");
  const maxDays = milestones[milestones.length - 1]?.days ?? 28;
  const fillPercent = Math.min(100, (streakDays / maxDays) * 100);

  return (
    <div className="wallet-surface-card border border-white/[0.04] bg-[var(--surface-2)]">
      <div className="text-center">
        <h2 className="flex items-center justify-center gap-2 text-sm font-black text-white sm:text-base">
          <Gift className="h-4 w-4 text-[var(--gold-400)]" aria-hidden="true" />
          {t("checkIn.cumulativeTitle")}
        </h2>
        <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">{t("checkIn.cumulativeDesc")}</p>
      </div>

      <div className="relative mt-5 pb-1">
        <div className="absolute left-[10%] right-[10%] top-[2.65rem] h-1 rounded-full bg-[var(--surface-4)]" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--gold-500)] via-[var(--gold-400)] to-[var(--Main-Primary)] transition-all duration-500"
            style={{ width: `${fillPercent}%` }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-4 gap-1 sm:gap-2">
          {milestones.map((m) => {
            const reached = streakDays >= m.days;
            const nextMilestoneDays = milestones.find((x) => streakDays < x.days)?.days;
            const isActiveTarget = !reached && m.days === nextMilestoneDays;

            return (
              <button
                key={m.days}
                type="button"
                onClick={() => onSelect?.(m.days)}
                aria-label={t("checkIn.milestoneDialog.title", { days: m.days })}
                className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center outline-none active:scale-95"
              >
                <span
                  className={`mb-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:text-[11px] ${
                    isActiveTarget
                      ? "bg-[var(--gold-400)]/15 text-[var(--gold-300)] ring-1 ring-[var(--gold-400)]/40"
                      : reached
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-[var(--surface-3)] text-zinc-500"
                  }`}
                >
                  {t("checkIn.milestoneGems", { amount: m.reward })}
                </span>

                <div
                  className={`grid h-11 w-11 place-items-center rounded-full border transition-all ${
                    isActiveTarget
                      ? "border-[var(--gold-400)]/50 bg-[var(--surface-3)] shadow-[0_0_16px_rgba(249,201,60,0.2)]"
                      : reached
                        ? "border-emerald-500/40 bg-[var(--surface-3)] text-emerald-400"
                        : "border-white/[0.06] bg-[var(--surface-1)] text-zinc-600"
                  }`}
                >
                  {reached ? (
                    <Gift className="h-5 w-5 text-[var(--gold-300)]" aria-hidden="true" />
                  ) : isActiveTarget ? (
                    <Gift className="h-5 w-5 text-[var(--gold-400)]" aria-hidden="true" />
                  ) : (
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>

                <span className="mt-2 text-[10px] font-bold text-zinc-400 sm:text-[11px]">{t("checkIn.milestoneDays", { days: m.days })}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
