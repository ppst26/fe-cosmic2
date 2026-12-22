import { getVipLevelUpOverallPercent, getVipRankTier } from "@/app/data/vipMockData";
import type { VipPlayerState } from "@/app/types/vip";

export function vipProgress(player: VipPlayerState) {
  const target = player.levelUpTarget;
  return {
    level: getVipRankTier(player.currentRankId).vipLevel,
    percent: target ? getVipLevelUpOverallPercent(
      player.depositProgress, player.turnoverProgress, target.depositTarget, target.turnoverTarget
    ) : 100,
  };
}
