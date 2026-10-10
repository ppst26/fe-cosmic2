import { localizedRedirect } from "@/lib/i18n/server";

/** รวมกับหน้า /cashback แล้ว — เส้นทางเดิมพาไปแท็บคืนยอดเสีย */
export default async function CommissionLegacyRedirect() {
  await localizedRedirect("/cashback");
}
