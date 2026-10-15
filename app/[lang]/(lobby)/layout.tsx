import type { ReactNode } from "react";
import { LobbyShell } from "@/components/layout/LobbyShell";
import { loadLobbyContent } from "@/lib/api/lobby";

/**
 * Layout ร่วมของหน้า lobby (/ · /slots · /casino · /fishing · /sport · /cards · /lottery)
 * คง LobbyShell ไว้อินสแตนซ์เดียวข้ามการสลับหมวด — header / nav / footer ไม่ remount จึงไม่กระพริบ
 * โหลดเนื้อหา lobby ฝั่ง server — HTML แรกมีแบนเนอร์/เกมครบ
 */
export default async function LobbyGroupLayout({ children }: { children: ReactNode }) {
  const content = await loadLobbyContent();
  return <LobbyShell content={content}>{children}</LobbyShell>;
}
