import { NextResponse } from "next/server";

export async function POST() {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return NextResponse.json({
    success: true,
    message: "ออกจากระบบเรียบร้อยแล้วค่ะ",
  });
}
