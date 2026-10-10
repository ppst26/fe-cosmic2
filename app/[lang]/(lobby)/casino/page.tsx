import { localizedRedirect } from "@/lib/i18n/server";

/** เข้าหมวดคาสิโนแล้วเปิด layout ค่าย+เกม (SA Gaming) */
export default async function CasinoPage() {
  await localizedRedirect("/casino/67");
}
