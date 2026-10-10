import { GamingGamesView } from "@/components/gaming/GamingGamesView";

export default async function SportProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GamingGamesView categoryId="sport" providerKey={id} />;
}
