# Lottery mock API — Black-Purple

ใช้ mock เพื่อพัฒนา flow ก่อนเชื่อม backend จริง โดยคง logic เลือกเลข ใส่ราคา และสร้างโพยเดิม ข้อมูลจำลองและกติกาที่ยังไม่ได้ตรวจสอบกับเว็บอ้างอิงไม่ใช่สัญญาของระบบจริง

## สลับแหล่งข้อมูล

- ไม่ตั้ง `NEXT_PUBLIC_API_BASE_URL`: browser เรียก HTTP `/api/lottery/*` ในแอปนี้ ส่วน SSR อ่าน provider ชุดเดียวกันโดยตรง จึงไม่ต้องเรียก HTTP กลับเข้า server ตัวเอง
- ตั้ง `NEXT_PUBLIC_API_BASE_URL=https://your-backend.example` แล้ว restart/rebuild: ตัวอ่านข้อมูลหวยและ action ส่งโพย/อ่านโพยจะเรียก backend ผ่าน `apiFetch` พร้อม cookie โดยอัตโนมัติ ตัวอ่านข้อมูลไม่ fallback เป็น mock เมื่อ backend ตอบ error
- ตัวแปรนี้ใช้ร่วมทั้งแอป ไม่ใช่เฉพาะหวย ตรวจ auth/session และ endpoint โดเมนอื่นก่อนสลับทั้งระบบ
- mock read route ปิดตัวเองเมื่อมี base URL จริง ไม่แก้หรือคัดลอก `.env` ในงานนี้

## จุดเชื่อมต่อ

| Method / path | ข้อมูล / query | Auth |
|---|---|---|
| GET `/api/lottery/catalog` | รายการตลาดและเส้นทาง | ไม่ต้อง |
| GET `/api/lottery/hub` | featured, grid, latest | ไม่ต้อง |
| GET `/api/lottery/markets` | ข้อมูลตลาด | ไม่ต้อง |
| GET `/api/lottery/markets/:slug/rounds` | รอบเปิด/ปิด, min/max; `from` เป็น ISO datetime (optional สำหรับ mock) | ไม่ต้อง |
| GET `/api/lottery/markets/:slug/rules` | `{ rules, doc }`: อัตราจ่าย, min/max, เนื้อหากติกา | ไม่ต้อง |
| GET `/api/lottery/yiki/board` | groups, betTypes, settlement | ไม่ต้อง |
| GET `/api/lottery/thai/board` | groups, betTypes, lastResult | ไม่ต้อง |
| GET `/api/lottery/results?date=YYYY-MM-DD` | ผลหวยของวันนั้น | ไม่ต้อง |
| POST `/api/lottery/bets` | ส่งรายการเลข/ราคาและรอบ | ต้อง login |
| GET `/api/lottery/slips` | `scope=pending|history`, market, result, from, to, cursor, limit | ต้อง login |
| GET `/api/lottery/slips/:slipId` | รายละเอียดโพยของผู้ใช้ | ต้อง login |

GET สำเร็จคืน JSON payload โดยตรง (ไม่มี `{ data }` ครอบบน wire) ส่วน `apiFetch` ห่อเป็น `ApiResult<T>` ให้ UI ภายในแอป ข้อผิดพลาดคืน 4xx/5xx + `{ error: string }` วันที่ไม่มีจริง = 400, ตลาด/endpoint ไม่มี = 404, session ไม่มี = 401 ใน endpoint สมาชิก

ตัวอย่างส่งโพย (ใช้ roundId จาก rounds API):

```json
{
  "market": "yiki-5",
  "roundId": "<round.id>",
  "note": "ทดสอบ mock",
  "lines": [{ "typeKey": "<bet type id>", "number": "012", "amount": 10 }]
}
```

เก็บเลขเป็น string เพื่อรักษาเลขศูนย์นำหน้า ส่งสำเร็จคืน `{ ok: true, slipId, reference, totalAmount, lineCount, submittedAt }` ส่งไม่สำเร็จคืน `{ ok: false, error }` ชนิดเต็มอยู่ใน `app/types/lotteryBetApi.ts` และ `app/types/lotterySlip.ts`

## ตำแหน่งแก้ตอนต่อ API จริง

- `lib/api/endpoints.ts`: path/method ของ contract
- `lib/api/lotteryContent.ts`: adapter ข้อมูลตลาด รอบ กระดาน กติกา ผลหวย; ถ้า DTO จริงต่าง ให้ map ที่นี่
- `lib/lottery/submitBetSlip.ts`, `fetchLotterySlip.ts`: adapter ส่งโพย/อ่านโพยที่มีอยู่
- `app/hooks/api/lottery.ts`, `lotterySlips.ts`: hook/cache ที่ UI ใช้ กติกาใน modal และหน้าเต็มใช้ hook เดียวกัน
- `lib/lottery/mockContent.ts`, `app/data/*MockData.ts`: fixtures/generators ของ mock เท่านั้น
- `app/api/lottery/[...path]/route.ts`: public mock read router; route bets/slips เดิมมี priority และตรวจ session ของตัวเอง

## ข้อจำกัดของ mock ที่ยังคงเดิม

- โพยอยู่ใน memory แยกเจ้าของ หายเมื่อ restart และไม่แชร์ข้าม server instance
- มี seed ประวัติและการคำนวณผลจำลอง ไม่ใช่ผลรางวัลจริง
- ส่งโพยตรวจชนิดเลข จำนวนหลัก และราคาจากกติกาฝั่ง server แต่ยังไม่ตัด wallet และยังไม่ตรวจรอบปิดใน transaction
- ก่อนใช้งานเงินจริง backend ต้องจัดการยอดเงิน เวลาเปิดรับ อัตราจ่าย สิทธิ์ผู้ใช้ และป้องกันส่งซ้ำอย่าง atomic; mock นี้สำหรับพัฒนา flow
- การมี mock API ไม่ใช่การยืนยันว่า UI ทุก flow ตรงเว็บอ้างอิงแล้ว

## การตรวจสอบ

ใช้ `lib/lottery/mockContent.test.ts` ตรวจ HTTP contract ทุกตลาด/validation, `lib/api/lotteryTransport.test.ts` ตรวจ base URL/query/cookie และไม่ fallback, รวมถึง tests เดิมของอัตราจ่าย/โพย/ตัวกรอง

มาตรฐาน API ของ Black-Purple ยึด `AGENTS.md` ปัจจุบัน; คำสั่ง sync กลับ glass ในเอกสารเก่าเป็นประวัติเดิม การแก้ที่อนุมัติในโปรเจกต์นี้บันทึกเหตุผลและ checksum ที่ `backend-layer.manifest.json` → `projectOverrides` โดยคง baseline เดิมและยังตรวจ drift ทั้งสองส่วน
