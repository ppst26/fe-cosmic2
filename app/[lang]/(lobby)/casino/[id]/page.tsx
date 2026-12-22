import { GamingGamesView } from "@/components/gaming/GamingGamesView";
import { notFound } from "next/navigation";
import { CASINO_ITEMS } from "@/app/data/casinoProvidersData";
import { localizedRedirect } from "@/lib/i18n/server";

/**
 * /casino/[slug] — คาสิโนสดไม่มีรายการเกม: เข้าหน้าเล่นของค่ายทันที
 * (href ของ CASINO_ITEMS สร้างด้วย buildCasinoProviderPlayHref → /play/casino-<slug>-live)
 */
export default async function CasinoProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const slug = id.toLowerCase();
  if (["wecasino", "yeebet", "afb1188_livecasino"].includes(slug)) {
    return <GamingGamesView categoryId="casino" providerKey={slug} />;
  }
  const item = CASINO_ITEMS.find((c) => c.href.startsWith(`/play/casino-${encodeURIComponent(slug)}-live`));
  if (!item) notFound();
  await localizedRedirect(item.href);
}
