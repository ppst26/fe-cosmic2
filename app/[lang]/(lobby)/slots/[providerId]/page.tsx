import { GamingGamesView } from "@/components/gaming/GamingGamesView";

export default async function SlotProviderPage({
  params,
}: {
  params: Promise<{ providerId: string }>;
}) {
  const { providerId } = await params;
  return <GamingGamesView categoryId="slot" providerKey={providerId} />;
}
