import { localizedRedirect } from "@/lib/i18n/server";

export default async function RewardHubPage() {
  await localizedRedirect("/gems-store");
}
