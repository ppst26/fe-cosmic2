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
| 4a | `lib/i18n/config.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/fonts.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/I18nProvider.tsx` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages.test.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/auth.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/cashback.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/common.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/errors.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/games.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/home.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/index.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/lottery.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/meta.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/nav.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/profile.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/promotions.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/referral.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/rewards.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/transactions.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/vip.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/en/wallet.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/fil.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/id.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/km.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/lo.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/my.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/auth.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/cashback.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/common.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/errors.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/games.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/home.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/index.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/lottery.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/meta.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/nav.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/profile.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/promotions.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/referral.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/rewards.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/transactions.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/vip.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/th/wallet.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/vi.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/messages/zh.json` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/MessagesBoundary.tsx` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/navigation.tsx` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/routing.test.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/routing.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/server.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/translate.test.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/translate.ts` | 132f1b4 | 71b9b39 |  |
| 4a | `lib/i18n/useFormat.ts` | 132f1b4 | 71b9b39 |  |
| 4b | `proxy.ts` | 132f1b4 | aeb914b | ลอกตาม glass; vipRoutes เขียนทับของเดิม |
| 4b | `lib/vipRoutes.ts` | 132f1b4 | aeb914b | ลอกตาม glass; vipRoutes เขียนทับของเดิม |
| 4b | `scripts/i18n-swap-imports.mjs` | 132f1b4 | aeb914b | ลอกตาม glass; vipRoutes เขียนทับของเดิม |
| 5a | `app/data/activitiesHubMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/casinoFeaturedData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/casinoProvidersData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/dailyCheckInMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/desktopLobbyMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/fishingFeaturedData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/fishingProvidersData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/gemsStoreMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/hallOfFameMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/hotGamesFeaturedData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/lobbyAnnouncementMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/lobbyMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/menuIconAssets.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/menuMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/mostOnlineLobbyMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/profileHubMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/referralMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/rewardFeaturesMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/slotProviderCoverData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/slotProvidersData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/sportFeaturedData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/sportProvidersData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/data/walletMockData.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/activities.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/checkIn.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/lobby.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/menu.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/profile.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/promotions.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/providers.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/referral.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `app/types/reward.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/activities.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/checkIn.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/coupon.test.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/coupon.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/endpoints.test.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/endpoints.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/gemsStore.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/http.test.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/http.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/lobby.test.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/lobby.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/mock.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/profile.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/promotions.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/referral.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/api/rewardFeatures.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/categoryProviderPaths.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/domain/checkIn.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/domain/referral.ts` | 132f1b4 | cbd2c14 |  |
| 5a | `lib/gamePlayPaths.ts` | 132f1b4 | cbd2c14 |  |
| 5b-7,11 | `app/[lang]/reward/exchange-money/page.tsx` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/auth/login/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/auth/logout/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/auth/profile/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/auth/register/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/auth/session/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/lottery/bets/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/lottery/slips/[slipId]/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/lottery/slips/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/promotions/[id]/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/api/promotions/route.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/components/auth/AuthProvider.tsx` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/components/lottery/useLotteryI18n.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/components/promotions/promotionDetailHref.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/components/promotions/PromotionsCatalogProvider.tsx` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/cashbackMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/depositMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lossRebateMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lotteryCatalogMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lotteryHubMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lotteryIconAssets.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lotteryMarketsMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/lotteryRoundsMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/luckyWheelMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/pendingTransactionMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/signupMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/thaiLottoMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/transactionsMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/vipMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/withdrawMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/data/yikiMockData.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/account.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/lottery.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/lotterySlips.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/member.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/money.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/promotions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/api/transactions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/apiStatus.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/apiStatus.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useApi.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useApiErrorText.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useCarouselAutoplay.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useFluctuatingOnlineCount.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useInfiniteSnapCarousel.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useIsClient.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useLazyOverlayMount.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useLobbyMobileHeaderHeight.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useLotteryBetSubmit.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useOverlayLayer.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useRequireAuthAction.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useUrlParams.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useUrlSearchParams.tsx` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/hooks/useUrlTab.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/lib/transactionDateUtils.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/cashback.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/lottery.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/transactions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/lotteryBetApi.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/lotterySlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/notifications.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/signup.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/transaction.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/vip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/wallet.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/wheelTheme.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `app/types/yiki.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/cashback.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/deposit.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/deposit.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/lotteryContent.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/lotteryContent.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/member.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/transactions.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/transactions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/vip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/wheel.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/withdraw.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/withdraw.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/auth/client.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/domain/transactions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/domain/wheelTheme.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/buildSubmittedSlip.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/buildSubmittedSlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/fetchLotterySlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/labels.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSettlement.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSlipSeed.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSlipStore.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/resolvePlayRound.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/rules.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/rules.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipFilters.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipFilters.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipRange.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/submitBetSlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/yikiToThaiBetTypes.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/mostOnlineDisplayCount.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/overlayUrl.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/promotions/promotionCatalog.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/promotions/promotionFilters.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/uiConstants.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `scripts/export-promotions-catalog.mjs` | 132f1b4 | 9319187 | ลอกตามเดิม (บางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/vip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/wheel.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/withdraw.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/api/withdraw.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/auth/client.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/domain/transactions.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/domain/wheelTheme.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/buildSubmittedSlip.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/buildSubmittedSlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/fetchLotterySlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/labels.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSettlement.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSlipSeed.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/mockSlipStore.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/resolvePlayRound.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/rules.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/rules.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipFilters.test.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipFilters.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/slipRange.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/submitBetSlip.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/lottery/yikiToThaiBetTypes.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/mostOnlineDisplayCount.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/overlayUrl.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/promotions/promotionCatalog.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/promotions/promotionFilters.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `lib/uiConstants.ts` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 5b-7,11 | `scripts/export-promotions-catalog.mjs` | 132f1b4 | 9319187 | ลอกตามเดิม (ข้อมูล/โค้ดบางไฟล์เขียนทับของเดิมใน bp) |
| 13-14 | `app/data/notificationsMockData.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/notifications/NotificationProvider.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/i18n/LanguagePickerProvider.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/i18n/LocaleFlag.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/pwa/PwaInstallProvider.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/hub/DesktopHubModalProvider.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/hub/DesktopHubTransactionsBody.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/hub/hubModalRegistry.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/hub/HubNavLink.tsx` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/components/hub/useIsDesktop.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `public/cmb-rounded.avif` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/data/cardsProvidersData.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/data/hallOfFameGenerator.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/data/homeProviderLogosData.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/data/providerGamesData.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/data/tournamentImagePaths.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/lib/categoryProviderFromPath.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/lib/lobbyCategoryFromPath.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/lib/gameCardEnterMotion.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/sw.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/serwist/[path]/route.ts` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `next.config.ts` | 132f1b4 | cd5bfe8 | เขียนทับของเดิมใน bp |
| 13-14 | `eslint.config.mjs` | 132f1b4 | cd5bfe8 | ลอกแล้วเพิ่ม ignore lottery-kit/** |
| 13-14 | `public/pwa/apple-touch-icon.png` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `public/pwa/icon-192.png` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `public/pwa/icon-512.png` | 132f1b4 | cd5bfe8 | ลอกตามเดิม |
| 13-14 | `app/manifest.ts` | 132f1b4 | cd5bfe8 | ลอกแล้วแก้ชื่อแบรนด์/สี |

หมายเหตุ: `lib/i18n/messages/**` (ก๊อปในขั้น 4a, commit 71b9b39) ถูกแก้ภายหลังตามคำสั่งผู้ใช้: แทนที่ชื่อแบรนด์ "Cosmicbet" เป็น "CMB Neptune" ทุกไฟล์ และตั้ง `meta.title`/`meta.description` (th, en) เป็น "CMB Neptune Theme เดิมพันออนไลน์"

## Theme switch (UI/CSS ของ black-purple เท่านั้น — ไม่มีใน glass)

- ตาม `docs/THEME-SWITCH-GUIDE.md`: `scripts/themes/*` → `app/styles/themes.css` + `lib/themes.ts` (generated), `lib/theme.ts`, `ThemeCustomizerModal`, `CosmicLogo` dark/light
- ปรับเข้ากับ token เดิม: hex แบรนด์ → `var(--purple-*)`/`--bg-surface*`, เพิ่ม token ใน generator (`--brand-violet-700`, `--nebula-*`, `--category-active-gradient`, `--cta-primary-glow*`, `--sheet-*-fill`)
