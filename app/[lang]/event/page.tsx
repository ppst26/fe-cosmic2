import { localizedRedirect } from "@/lib/i18n/server";
import { OVERLAY_HUB_KEY, OVERLAY_LAYER_KEY } from "@/lib/overlayUrl";

export default async function EventPage() {
  const query = new URLSearchParams({ [OVERLAY_LAYER_KEY]: "hub", [OVERLAY_HUB_KEY]: "activities" });
  return localizedRedirect(`/?${query}`);
}
