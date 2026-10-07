import { redirect } from "next/navigation";

/** เข้าหมวดสล็อตแล้วเปิด layout ค่าย+เกมทันที (ค่ายเริ่มต้น PG) */
export default function SlotsPage() {
  redirect("/slots/pg");
}
