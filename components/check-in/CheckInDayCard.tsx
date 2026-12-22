"use client";

import { Check } from "lucide-react";
import { COSMIC_BTN_GLASS_PILL_SM } from "@/app/components/ui/cosmicButtonClasses";
import { CheckInGemIcon } from "@/components/check-in/CheckInGemArt";
import { useT } from "@/lib/i18n/I18nProvider";

export type CheckInDayState = {
  day: string;
  reward: number;
  isWeekBonus: boolean;
  isClaimed: boolean;
  isToday: boolean;
};

type CheckInDayCardProps = {
  item: CheckInDayState;
  onClaim?: () => void;
  singleControl?: boolean;
};

/** การ์ดรางวัลรายวัน — ใช้ในกริด 3+4 บนหน้า /check-in */
export function CheckInDayCard({ item, onClaim, singleControl }: CheckInDayCardProps) {
  const t = useT("rewards");
  const isDone = item.isClaimed;
  const canClaim = item.isToday && !isDone;

  const shellClass = canClaim
    ? "check-day--available"
    : isDone
      ? "check-day--claimed"
      : "check-day--locked";

  return (
    <div
      role={canClaim ? "button" : undefined}
      tabIndex={canClaim ? 0 : undefined}
      onClick={canClaim ? onClaim : undefined}
      onKeyDown={
        canClaim
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClaim?.();
              }
            }
          : undefined
      }
      className={`check-day relative flex min-h-[7.25rem] flex-col items-center justify-between rounded-[var(--radius-card)] px-1.5 py-2 text-center transition-transform sm:min-h-[7.75rem] sm:px-2 sm:py-2.5 ${shellClass} ${
        canClaim ? "cursor-pointer active:scale-[0.98]" : ""
      }`}
    >
      {isDone && (
        <span
          className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full primary-badge"
          aria-hidden="true"
        >
          <Check className="h-3 w-3 stroke-[3]" />
        </span>
      )}

      <span className="text-[11px] font-bold text-zinc-300 sm:text-xs">{item.day}</span>

      <CheckInGemIcon
        variant={item.isWeekBonus ? "bundle" : "single"}
        className="relative my-0.5 h-8 w-8 sm:h-9 sm:w-9"
      />

      <span
        className={`font-mono text-xs font-black ${canClaim ? "text-[var(--gold-300)]" : isDone ? "text-zinc-500" : "text-zinc-400"}`}
      >
        +{item.reward}
      </span>

      <div className="mt-1 w-full">
        {isDone ? (
          <span className={`${COSMIC_BTN_GLASS_PILL_SM} block w-full text-center text-zinc-500`}>{t("checkIn.dayStatus.claimed")}</span>
        ) : canClaim && singleControl ? (
          <span className="gold-tab gold-tab--compact flex w-full items-center justify-center !min-h-8 !h-8 !rounded-full !px-2 !text-[10px] sm:!text-[11px]">
            {t("checkIn.dayStatus.today")}
          </span>
        ) : canClaim ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClaim?.();
            }}
            className="gold-tab gold-tab--compact w-full !min-h-8 !h-8 !rounded-full !px-2 !text-[10px] sm:!text-[11px] cursor-pointer border-0"
          >
            {t("checkIn.dayStatus.today")}
          </button>
        ) : (
          <span className={`${COSMIC_BTN_GLASS_PILL_SM} block w-full text-center text-zinc-600`}>{t("checkIn.dayStatus.locked")}</span>
        )}
      </div>
    </div>
  );
}
