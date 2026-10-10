import { localizedRedirect } from "@/lib/i18n/server";

/** เส้นทางเดิม — ไปหน้า /event */
export default async function EventsLegacyRedirect() {
  await localizedRedirect("/event");
}
