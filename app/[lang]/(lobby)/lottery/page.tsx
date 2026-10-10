"use client";

import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotteryHubContent } from "@/app/components/lottery/LotteryHubContent";

/**
 * หน้าแรกแทงหวย (Lottery Hub) — /lottery
 */
export default function LotteryHubPage() {
  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{ title: "แทงหวย", backHref: "/" }}
      mainClassName="lottery-hub-page lottery-scroll-page pb-8"
    >
      <LotteryHubContent />
    </LobbyDesktopPageShell>
  );
}
