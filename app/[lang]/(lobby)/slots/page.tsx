import { localizedRedirect } from "@/lib/i18n/server";

/** เข้าหมวดสล็อตแล้วเปิด layout ค่าย+เกมทันที (ค่ายเริ่มต้น PG) */
export default async function SlotsPage() {
  await localizedRedirect("/slots/pg");
}
