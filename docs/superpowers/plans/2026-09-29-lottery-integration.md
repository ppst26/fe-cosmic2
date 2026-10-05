# Lottery Integration Implementation Plan (Zero Dependencies & Black-Purple Theme)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the exported lottery kit (`app/lottery-kit/dist`) into the `black-purple` Next.js 16 (React 19) project to provide a full-featured lottery experience under `/lottery` with zero external dependencies and integrated Black-Purple theme.

**Architecture:** Copy and adapt lottery modules (API routes, components, styles, data, and hooks) into the application. Use a custom pure TypeScript `cn()` utility in `lib/utils.ts` and a custom pure React modal in `LotteryBetResultDialog.tsx` (eliminating `radix-ui` and `clsx`). Wrap all lottery pages in `LotteryRouteShell.tsx` which integrates the project's `HeaderBar`, `Footer`, `Breadcrumb`, and modals.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Lucide React.

## Global Constraints
- Zero new npm dependencies: Do NOT install `radix-ui`, `clsx`, or `tailwind-merge`.
- Preserve existing project components and routes without breaking changes.
- Ensure all imports use `@/app/...` or `@/lib/...` aligned with `tsconfig.json`.
- Maintain Black-Purple aesthetic tokens and responsiveness.

---

### Task 1: Create Pure TypeScript `cn()` Utility

**Files:**
- Create: `lib/utils.ts`

**Interfaces:**
- Produces: `cn(...inputs: any[]): string` - filters falsy values and joins string class names.

- [ ] **Step 1: Create `lib/utils.ts`**

```typescript
type ClassValue = ClassValue[] | string | number | boolean | null | undefined;

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  function parse(val: ClassValue) {
    if (!val) return;
    if (typeof val === "string" || typeof val === "number") {
      classes.push(String(val));
    } else if (Array.isArray(val)) {
      val.forEach(parse);
    }
  }

  inputs.forEach(parse);
  return classes.join(" ");
}
```

- [ ] **Step 2: Verify `lib/utils.ts` with node**

Run: `node -e "const { cn } = require('./lib/utils.ts'); console.log(cn('a', false && 'b', undefined, 'c'))"` or via tsx/node import check.
Expected: Returns clean combined class string `"a c"`.

---

### Task 2: Copy Lottery Kit Modules into the Application

**Files:**
- Copy source: `app/lottery-kit/dist/`
- Target directories:
  - `app/api/lottery/`
  - `app/components/lottery/`
  - `app/components/ui/` (`LotteryKitIcons.tsx`, `cosmicButtonClasses.ts`, `responsiveSheetDialog.ts`)
  - `app/data/` (`lottery*`, `thaiLottoMockData.ts`, `yikiMockData.ts`)
  - `app/hooks/useLotteryBetSubmit.ts`
  - `app/lib/bangkokTime.ts`
  - `app/styles/` (CSS token & styling files)
  - `app/types/` (`lottery*.ts`, `yiki.ts`)
  - `lib/lottery/` (`buildSubmittedSlip.ts`, `fetchLotterySlip.ts`, `mockSlipStore.ts`, `resolvePlayRound.ts`, `submitBetSlip.ts`, `yikiToThaiBetTypes.ts`)
  - `app/lottery/` (all pages & sub-routes)

- [ ] **Step 1: Execute file copy script to merge all files safely**

Run a script to copy files from `app/lottery-kit/dist/` to corresponding targets, skipping overwrite of any existing project files outside lottery.

- [ ] **Step 2: Verify directory presence**

Ensure `app/lottery`, `app/components/lottery`, `app/api/lottery`, `app/styles`, and `lib/lottery` exist with expected files.

---

### Task 3: Refactor `LotteryBetResultDialog.tsx` for Pure React Modal (Zero Radix UI)

**Files:**
- Modify: `app/components/lottery/LotteryBetResultDialog.tsx`

**Interfaces:**
- Consumes: `open: boolean`, `onOpenChange: (open: boolean) => void`, `title: string`, `description?: string`, `children?: React.ReactNode`
- Eliminates: `import { Dialog } from "radix-ui"`

- [ ] **Step 1: Replace `radix-ui` implementation with pure React modal**

Update `app/components/lottery/LotteryBetResultDialog.tsx` to handle backdrop click, escape key, focus trapping, and smooth scale animation without importing `radix-ui`.

- [ ] **Step 2: Verify no remaining imports of `radix-ui`**

Search codebase: `grep "radix-ui"`
Expected: 0 matches.

---

### Task 4: Create `LotteryRouteShell.tsx` with Black-Purple Integration

**Files:**
- Create: `app/components/layout/LotteryRouteShell.tsx`

**Interfaces:**
- Props:
  - `children: React.ReactNode`
  - `activeCategoryId?: string`
  - `subHeader?: { title: string; backHref?: string }`
  - `mainClassName?: string`
  - `hideBottomNav?: boolean`
- Renders:
  - `HeaderBar` with `activeCat="lotto"`
  - `Breadcrumb` bar with Back button (`← กลับ`)
  - Main content container
  - `Footer` & `FloatingControls`
  - Modals (`LoginModal`, `WalletModal`, `ThemeCustomizerModal`)

- [ ] **Step 1: Write `app/components/layout/LotteryRouteShell.tsx`**

Implement the full shell connecting the global header, wallet modal, login modal, and footer.

- [ ] **Step 2: Verify shell compiles cleanly**

Run Next.js type check on the shell file.

---

### Task 5: Configure CSS in `app/globals.css`

**Files:**
- Modify: `app/globals.css`
- Ensure: `app/styles/globals-lottery.css` contains all imports

- [ ] **Step 1: Create `app/styles/globals-lottery.css` if missing**

Ensure it imports:
```css
@import "./tokens.css";
@import "./base.css";
@import "./scrollbars.css";
@import "./glass-cards.css";
@import "./buttons.css";
@import "./layout.css";
@import "./modals.css";
@import "./lottery.css";
@import "./focus-input.css";
```

- [ ] **Step 2: Add `@import "./styles/globals-lottery.css";` to `app/globals.css`**

Add import directly following `@import "tailwindcss";`.

---

### Task 6: Patch Shell & Hub in Lottery Pages

**Files:**
- Modify: `app/lottery/page.tsx`
- Modify: `app/components/lottery/LotteryPlayPageShell.tsx`
- Modify: `app/lottery/**/page.tsx`

- [ ] **Step 1: Replace `LobbyDesktopPageShell` imports with `LotteryRouteShell`**

Run replacement across `app/lottery/**` and `app/components/lottery/**`.

- [ ] **Step 2: Configure `app/lottery/page.tsx` as standalone Hub**

Ensure `app/lottery/page.tsx` renders `<LotteryRouteShell>` wrapping `<LotteryHubContent />`.

- [ ] **Step 3: Replace any remaining `Icons` imports with `LotteryKitIcons`**

Ensure all lottery components import from `@/app/components/ui/LotteryKitIcons`.

---

### Task 7: Build Verification & End-to-End Testing

**Files:**
- Test all lottery routes and mock API endpoints

- [ ] **Step 1: Run TypeScript compiler check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 2: Verify HTTP endpoints on dev server**

Check:
- `http://localhost:3000/lottery` -> 200 OK
- `http://localhost:3000/lottery/thai-government` -> 200 OK
- `http://localhost:3000/lottery/yiki-5` -> 200 OK
- `http://localhost:3000/lottery/slips` -> 200 OK
- `http://localhost:3000/api/lottery/slips` -> 200 OK (JSON array)

- [ ] **Step 3: Test bet submission flow**

Send a test POST request to `http://localhost:3000/api/lottery/bets` and verify ticket ID generation.
