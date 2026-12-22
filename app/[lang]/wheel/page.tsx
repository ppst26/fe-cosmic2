import { LuckyWheelPageContent } from "@/app/components/wheel/LuckyWheelPageContent";
import { LobbyShell } from "@/components/layout/LobbyShell";
import { loadLobbyContent } from "@/lib/api/lobby";

export default async function LuckyWheelPage() {
  const content = await loadLobbyContent();
  return (
    <LobbyShell content={content}>
      <LuckyWheelPageContent />
    </LobbyShell>
  );
}
