# PORTED_FROM_GLASS

ไฟล์ที่ copy มาจาก `../glass` (อ่านอย่างเดียว) บันทึกตามขั้นของ `../black-purple-gap.md` ข้อ 7

- glass HEAD ที่ใช้เป็นต้นฉบับ: `132f1b4cd803d00a89d68a1ac6ac8c2932e49c83` (working tree ของ glass มีการเปลี่ยนแปลงค้างเฉพาะ `agent/skills/*` และ `next-env.d.ts` ไม่เกี่ยวกับไฟล์ที่ copy)
- ไฟล์ที่ copy ใช้ path และเนื้อหาเดียวกับ glass (ไม่ refactor) ถ้ามีการปรับต้องระบุในคอลัมน์หมายเหตุ

| ขั้น | path (เหมือนใน glass) | glass commit | commit ใน black-purple | หมายเหตุ |
|---|---|---|---|---|
| 3 | `lib/server/request.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/server/request.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/server/rateLimit.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/server/rateLimit.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/password.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/session.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/session.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/userStore.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/protectedPaths.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/demoUser.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/demoCredentials.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/auth/profileFormat.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/fieldInput.ts` | 132f1b4 | a5f48ee | เขียนทับของเดิมใน bp (glass เป็น superset) |
| 3 | `lib/format.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/format.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/semanticValue.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/semanticValue.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/uiConstants.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/domain/transactions.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/domain/wheelTheme.ts` | 132f1b4 | a5f48ee |  |
| 3 | `lib/domain/wheelTheme.test.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/types/auth.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/types/avatar.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/types/signup.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/types/wheelTheme.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/data/avatarPresets.ts` | 132f1b4 | a5f48ee |  |
| 3 | `app/data/signupMockData.ts` | 132f1b4 | a5f48ee |  |

เลื่อนจากขั้น 3 (ต้องรอ i18n ขั้น 4 เพราะ type ใช้ `MessageKey`): `lib/domain/checkIn.ts`, `lib/domain/referral.ts`, `app/types/checkIn.ts`, `app/types/referral.ts`

## Avatar picker (พอร์ตแบบ Thai-only, ยังไม่มี i18n/backend)

- `app/components/profile/ProfileAvatarPicker.tsx` — จาก glass `ProfileAvatarPicker.tsx` (132f1b4) · UI ใช้ token ของ black-purple: tile พื้นเทาเกือบดำ `#141414`, grid 4 คอลัมน์ให้พอดี sheet, เลือกแล้วใช้ ring ทอง
- `context/AuthContext.tsx` — เพิ่ม `avatarPresetId` + `updateAvatarPreset` (mock เก็บ localStorage) แทน `PATCH /api/auth/profile` ของ glass (รอ backend จริง)
- `app/profile/page.tsx` — เพิ่มส่วนรูปโปรไฟล์บนสุดของแท็บข้อมูลส่วนตัว
