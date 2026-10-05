import { GamingGamesView } from "@/components/gaming/GamingGamesView";

export default async function CasinoProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GamingGamesView categoryId="casino" providerKey={id} />;
}
