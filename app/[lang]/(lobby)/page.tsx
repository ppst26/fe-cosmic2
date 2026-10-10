import { loadLobbyContent } from "@/lib/api/lobby";
import { HomePageClient } from "./HomePageClient";

/**
 * หน้าแรก — โหลดเนื้อหา lobby ฝั่ง server (loadLobbyContent) แล้วส่งเป็น props
 * เหมือน glass: HTML แรกมีแบนเนอร์/เกมครบ ไม่กระพริบ
 */
export default async function HomePage() {
  const content = await loadLobbyContent();
  return <HomePageClient content={content} />;
}
