import { redirect } from "next/navigation";

/** เส้นทางเดิม — ไปหน้าแร็งค์ */
export default function VipLegacyRedirect() {
  redirect("/rank");
}
