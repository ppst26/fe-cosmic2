"use client";

import React from "react";
import { useParams, useSearchParams } from "next/navigation";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { MockGameViewport } from "@/app/components/game/MockGameViewport";

/**
 * หน้า mock เล่นเกม — HeaderBar อย่างเดียว · ไม่มี footer / breadcrumb · พื้นที่เกมเต็มจอ
 * (อ่าน title/provider จาก query ที่ buildGamePlayHref สร้าง)
 */
export default function GamePlayMockPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const gameId = decodeURIComponent((params?.gameId as string) || "unknown");
  const title = searchParams.get("title")?.trim() || gameId;
  const provider = searchParams.get("provider")?.trim() || undefined;

  return (
    <div className="game-play-page flex h-dvh max-h-dvh flex-col overflow-hidden bg-[var(--bg-app)] text-white">
      <HeaderBar />
      <main className="game-play-page__main min-h-0 flex-1">
        <MockGameViewport gameId={gameId} title={title} provider={provider} />
      </main>
    </div>
  );
}
