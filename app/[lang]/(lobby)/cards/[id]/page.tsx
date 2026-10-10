import { GamingGamesView } from "@/components/gaming/GamingGamesView";

export default async function CardProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GamingGamesView categoryId="card" providerKey={id} />;
}
