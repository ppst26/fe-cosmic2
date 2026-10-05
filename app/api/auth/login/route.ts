import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Simulate network latency (400ms)
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Basic mock authentication validation
    if (!username) {
      return NextResponse.json(
        { success: false, message: "กรุณากรอกชื่อผู้ใช้หรือเบอร์โทรศัพท์" },
        { status: 400 }
      );
    }

    // Mock successful member profile for CTMX Legend Pro
    const mockUser = {
      id: "usr_998877",
      username: username || "pp_legend",
      displayName: "คุณพีพี (VIP 3)",
      phone: "089-xxx-8899",
      vipTier: "VIP 3 Gold",
      balance: 28450.75,
      diamonds: 28450,
      points: 1580.0,
      unreadNotiCount: 3,
      avatar: "👑",
      accountNumber: "xxx-x-xx456-7 (KBANK)",
      referralCount: 14,
      commissionEarned: 1850.0,
      loginAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "เข้าสู่ระบบสำเร็จ ยินดีต้อนรับกลับค่ะ!",
      user: mockUser,
      token: "mock_jwt_token_cm_legend_pro_888",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ" },
      { status: 500 }
    );
  }
}
