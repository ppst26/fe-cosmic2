import { GamingGamesView } from "@/components/gaming/GamingGamesView";

export default async function FishProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GamingGamesView categoryId="fish" providerKey={id} />;
}
