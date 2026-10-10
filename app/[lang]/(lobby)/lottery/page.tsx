"use client";

import { LobbyDesktopPageShell } from "@/app/components/layout/LobbyDesktopPageShell";
import { LotteryHubContent } from "@/app/components/lottery/LotteryHubContent";
import { useT } from "@/lib/i18n/I18nProvider";

/**
 * หน้าแรกแทงหวย (Lottery Hub) — /lottery
 */
export default function LotteryHubPage() {
  const t = useT("lottery");
  return (
    <LobbyDesktopPageShell
      activeCategoryId="lottery"
      subHeader={{ title: t("hub.title"), backHref: "/" }}
      mainClassName="lottery-hub-page lottery-scroll-page pb-8"
    >
      <LotteryHubContent />
    </LobbyDesktopPageShell>
  );
}
