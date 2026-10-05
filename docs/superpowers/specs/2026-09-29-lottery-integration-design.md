# Lottery Page Integration (Zero Dependencies & Black-Purple Theme)

## 1. Overview
Integrate the exported `lottery-kit` into the `black-purple` Next.js 16 (React 19) project to create a comprehensive lottery system under `/lottery`. The integration will adhere strictly to a **Zero-Dependencies** approach (pure custom utilities for `cn` and Dialog) and follow the **Black-Purple** theme with the global `HeaderBar`, `Footer`, wallet modal, and breadcrumb navigation.

---

## 2. Key Requirements & Architecture

### 2.1 Zero-Dependencies Architecture (Option B)
- **`lib/utils.ts`**: Pure TypeScript implementation of `cn(...inputs)` combining classes and filtering out falsy values without external packages (`clsx`, `tailwind-merge`).
- **`LotteryBetResultDialog.tsx`**: Replace `radix-ui` `Dialog` with a lightweight, accessible React modal adhering to existing project modal patterns (fixed backdrop, z-index 50, Escape key dismiss, backdrop click dismiss, smooth scale transition).

### 2.2 Shell & Theme Integration (Option 1)
- **`app/components/layout/LotteryRouteShell.tsx`**:
  - Top `HeaderBar` connected to `activeCat="lotto"` with full wallet/login/register/theme modal triggers.
  - Sub-header / Breadcrumb bar showing current route (`หน้าแรก / แทงหวย / [ชื่อหวย]`) and a back button (`← กลับ`).
  - Centered main container: `w-full max-w-[1200px] mx-auto px-2 sm:px-4 py-4`.
  - Bottom `Footer` and `FloatingControls`.
- **CSS Tokens & Styles**:
  - Connect `app/styles/globals-lottery.css` in `app/globals.css`.
  - Maintain the Cosmic Black-Purple palette for all lottery components, cards, round strips, number pads, and slips.

---

## 3. Migration Plan & File Distribution

### 3.1 Target Files to Copy from `app/lottery-kit/dist/`
1. **API Endpoints (`app/api/lottery/`)**:
   - `app/api/lottery/bets/route.ts` (Place bet)
   - `app/api/lottery/slips/route.ts` (Get all slips)
   - `app/api/lottery/slips/[slipId]/route.ts` (Get slip by ID)
2. **Components (`app/components/lottery/`)**:
   - Board, Price Panel, Number Pad, Slip toolbar & summary, Thai Lotto & Yiki modules.
   - UI helpers in `app/components/ui/`: `LotteryKitIcons.tsx`, `cosmicButtonClasses.ts`, `responsiveSheetDialog.ts`.
3. **Data & Types (`app/data/`, `app/types/`, `app/hooks/`, `app/lib/`, `lib/lottery/`)**:
   - Catalog, market, rounds, mock datasets, Bangkok time helpers, slip builder, and bet submit hook.
4. **Styles (`app/styles/`)**:
   - `tokens.css`, `base.css`, `lottery.css`, `glass-cards.css`, `buttons.css`, `layout.css`, `modals.css`, `scrollbars.css`, `focus-input.css`.
   - `globals-lottery.css` entry file.
5. **Pages (`app/lottery/`)**:
   - `app/lottery/page.tsx` (Hub)
   - `app/lottery/thai-government/page.tsx` & `[roundId]/page.tsx`
   - `app/lottery/yiki-5/`, `yiki-15/`, `yiki-30/` (List & `[roundId]` play pages)
   - `app/lottery/[marketId]/` (Stock / foreign market pages)
   - `app/lottery/slips/` (Slip list & `[slipId]` detail)

### 3.2 Code Transformations & Patches
1. **Shell Replacement**:
   - Replace all occurrences of `@/app/components/layout/LobbyDesktopPageShell` with `@/app/components/layout/LotteryRouteShell`.
2. **Icon Replacement**:
   - Replace any remaining `@/app/components/ui/Icons` imports with `@/app/components/ui/LotteryKitIcons`.
3. **Pure Dialog Refactor**:
   - Refactor `app/components/lottery/LotteryBetResultDialog.tsx` to remove `from "radix-ui"` and use native React modal structure with backdrop, close button, and focus trap.

---

## 4. Verification & Testing
1. **Type Checking & Linting**: Run `npx tsc --noEmit` to verify all imports, aliases, and types resolve without error.
2. **Dev Server Verification**: Verify HTTP 200 response on:
   - `/lottery`
   - `/lottery/thai-government`
   - `/lottery/yiki-5`
   - `/lottery/slips`
   - `/api/lottery/slips`
3. **User Flow Validation**:
   - Check navigation between hub and specific lotto games.
   - Ensure header wallet buttons and login modal open correctly from within the lottery pages.
