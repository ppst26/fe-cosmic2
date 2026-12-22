import { localizedRedirect } from "@/lib/i18n/server";
import { OVERLAY_HUB_KEY, OVERLAY_LAYER_KEY } from "@/lib/overlayUrl";

export default async function PromotionsPage() {
  const query = new URLSearchParams({ [OVERLAY_LAYER_KEY]: "hub", [OVERLAY_HUB_KEY]: "promotions" });
  return localizedRedirect(`/?${query}`);
}
