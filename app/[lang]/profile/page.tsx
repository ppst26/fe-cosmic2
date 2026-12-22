import { localizedRedirect } from "@/lib/i18n/server";

/** Keep direct profile links on the account page. */
export default async function ProfilePage() {
  await localizedRedirect("/profile/account");
}
