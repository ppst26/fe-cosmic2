import { GamingGamesView } from "@/components/gaming/GamingGamesView";
import { notFound } from "next/navigation";
import { SPORT_ITEMS } from "@/app/data/sportProvidersData";
import { buildGamePlayHref } from "@/lib/gamePlayPaths";
import { localizedRedirect } from "@/lib/i18n/server";

/** /sport/[slug] — กีฬาไม่มีรายการเกม: เข้าหน้าเล่น mock ของค่ายทันที */
export default async function SportProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const slug = id.toLowerCase();
  if (slug === "fb_sport") {
    return <GamingGamesView categoryId="sport" providerKey={slug} />;
  }
  const item = SPORT_ITEMS.find((s) => s.href === `/sport/${slug}`);
  if (!item) notFound();
  await localizedRedirect(
    buildGamePlayHref({ id: `sport-${slug}`, title: item.title, provider: item.provider }),
  );
}
