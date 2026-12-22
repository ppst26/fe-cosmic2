"use client";

import React from "react";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useRecordGame } from "@/app/hooks/api/recentGames";
import { useParams, useSearchParams } from "next/navigation";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { MockGameViewport } from "@/app/components/game/MockGameViewport";
import { useGameLaunch } from "@/app/hooks/api/games";
import { useBottomNavClearance } from "@/app/hooks/useBottomNavClearance";

/**
 * หน้า mock เล่นเกม — HeaderBar อย่างเดียว · ไม่มี footer / breadcrumb · พื้นที่เกมเต็มจอ
 * (อ่าน title/provider จาก query ที่ buildGamePlayHref สร้าง)
 */
export default function GamePlayMockPage() {
  const params = useParams();
  /** ความสูง bottom nav (fixed ล่างจอ) — เว้นเป็น padding ให้พื้นที่เกมไม่ถูกบัง */
  const navClearance = useBottomNavClearance();
  const searchParams = useSearchParams();

  const gameId = decodeURIComponent((params?.gameId as string) || "unknown");
  const title = searchParams.get("title")?.trim() || gameId;
  const provider = searchParams.get("provider")?.trim() || undefined;
  // ขอ launchUrl จาก API (mock = null → แสดงพื้นที่ mock) · title/provider มาจาก query ระหว่างรอ
  const code = searchParams.get("gameCode");
  const launch = useGameLaunch(code && code !== "lobby" ? gameId + ":" + code : gameId, title, provider);

  useRecordGame(gameId, code, !!launch.data);

  return (
    <div className="game-play-page flex h-dvh max-h-dvh flex-col overflow-hidden bg-[var(--bg-app)] text-white">
      <HeaderBar />
      <main className="game-play-page__main min-h-0 flex-1" style={{ paddingBottom: navClearance }}>
        <ResourceGate resource={launch}>
          {(game) => <MockGameViewport
          gameId={gameId}
          title={title}
          provider={provider}
          launchUrl={game.launchUrl ?? null}
          />}
        </ResourceGate>
      </main>
    </div>
  );
}
