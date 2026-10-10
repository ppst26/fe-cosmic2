import { localizedRedirect } from "@/lib/i18n/server";

/** เส้นทางเดิม — ไปหน้า /gems-store */
export default async function DiamondShopLegacyRedirect() {
  await localizedRedirect("/gems-store");
}
