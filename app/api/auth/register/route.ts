import { NextResponse } from "next/server";
import { getSignUpBankById } from "@/data/signupMockData";
import {
  isBankAccountNumber,
  isPasswordLengthOk,
  isPersonName,
  isThaiMobilePhone,
  sanitizeBankAccount,
  sanitizePhone,
} from "@/lib/fieldInput";
import type { RegisterRequestBody } from "@/types/signup";

const registeredPhones = new Set<string>();

export async function POST(request: Request) {
  let body: RegisterRequestBody;
  try {
    body = (await request.json()) as RegisterRequestBody;
  } catch {
    return NextResponse.json(
      { success: false, message: "ข้อมูลไม่ถูกต้อง" },
      { status: 400 },
    );
  }

  const phone = sanitizePhone(body.phone ?? "");
  const password = body.password ?? "";
  const bankAccountNumber = sanitizeBankAccount(body.bankAccountNumber ?? "");

  if (!isThaiMobilePhone(phone)) {
    return NextResponse.json(
      { success: false, message: "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก ขึ้นต้นด้วย 0" },
      { status: 400 },
    );
  }

  if (!isPasswordLengthOk(password)) {
    return NextResponse.json(
      { success: false, message: "รหัสผ่านต้องมี 6–32 ตัวอักษร" },
      { status: 400 },
    );
  }

  if (!isPersonName(body.firstName ?? "") || !isPersonName(body.lastName ?? "")) {
    return NextResponse.json(
      { success: false, message: "ชื่อและนามสกุลต้องเป็นตัวอักษร" },
      { status: 400 },
    );
  }

  if (!body.bankId || !body.channelId || !isBankAccountNumber(bankAccountNumber)) {
    return NextResponse.json(
      { success: false, message: "กรุณากรอกเลขบัญชีและเลือกธนาคาร/ช่องทางให้ครบ" },
      { status: 400 },
    );
  }

  if (registeredPhones.has(phone)) {
    return NextResponse.json(
      { success: false, message: "เบอร์นี้มีบัญชีอยู่แล้ว" },
      { status: 409 },
    );
  }

  await new Promise((r) => setTimeout(r, 500));

  registeredPhones.add(phone);
  const bank = getSignUpBankById(body.bankId);
  const username = `user_${phone.slice(-4)}`;
  const displayName = `${body.firstName.trim()} ${body.lastName.trim()}`;

  const mockUser = {
    id: `usr_${Date.now()}`,
    username,
    displayName,
    phone: `${phone.slice(0, 3)}-xxx-${phone.slice(-4)}`,
    vipTier: "สมาชิกใหม่",
    balance: 0,
    diamonds: 0,
    points: 0,
    unreadNotiCount: 0,
    avatar: "🎉",
    accountNumber: `xxx-x-xx${bankAccountNumber.slice(-3)} (${bank?.label ?? body.bankId})`,
    referralCount: 0,
    commissionEarned: 0,
    loginAt: new Date().toISOString(),
  };

  return NextResponse.json({
    success: true,
    message: "สมัครสมาชิกสำเร็จ ยินดีต้อนรับ!",
    user: mockUser,
  });
}
