# 🎨 เอกสารวิเคราะห์และถอดแบบระบบ UI Design System: CTMX Legend Pro
> **แหล่งอ้างอิง:** `https://demo-legend-pro.ctmx.pro/`  
> **เป้าหมายโปรเจกต์:** พัฒนาธีม **Graphite + Deep Yellow (เทาดำ-เหลืองเข้ม)** (ชื่อโปรเจกต์เดิม Black-Purple) สำหรับ Next.js + Tailwind CSS  
> **วันที่บันทึก:** 25 กันยายน 2026

---

## 1. ภาพรวมสถาปัตยกรรม UI & เทคโนโลยี (Architecture Overview)

ระบบ UI ของ **Legend Pro (CTMX)** พัฒนาบนสถาปัตยกรรม Single Page Application (Nuxt 3 / Vue 3) ร่วมกับ **Tailwind CSS** และ Scoped CSS Component โดยออกแบบในสไตล์ **Modern Dark Gaming & Entertainment Dashboard** ที่เน้นความพรีเมียม, ความคมชัดของแสงเงา (Neon Glow / Inset Bevel), และระบบ Dynamic Theme Switching

### โครงสร้าง Layout หลัก (Core Layout Shell)
1. **Top Header Bar (ความสูง ~64px - 72px):**
   - ซ้าย: กล่องค้นหาเกม (Global Search Input) พร้อมไอคอนแว่นขยาย
   - กึ่งกลาง: แบรนด์โลโก้ (Center Logo)
   - ขวา: ปุ่มเข้าสู่ระบบ (Login), สมัครสมาชิก (Register), และ Language Switcher (ธงชาติ)
2. **Category Navigation Bar (แถบเมนูหมวดหมู่เกมแนวนอน):**
   - เมนูหมวดหมู่เกม 13 หมวด: หน้าหลัก, สล็อต, คาสิโน, กีฬา, หวย, แทงหวย, ยิงปลา, ไพ่, อาร์เคด, ต่อสู้, แคช, อื่นๆ
   - สไตล์ Tab: Active State มีพื้นหลังการ์เดียนต์ทอง/ปุ่มนูน + เส้นไฮไลท์สีทองขอบล่าง
3. **Hero Banner & Marquee Announcement:**
   - แบนเนอร์สไลด์ขนาดใหญ่ Aspect Ratio ~3.5:1 ขอบมนมนแบบสมูท
   - แถบวิ่งแจ้งเตือน (Marquee Text) พื้นหลังสีทึบ/โปร่งแสง มีไอคอนลำโพงกระจายเสียงสีทอง
4. **Quick Action Cards & Referral Box:**
   - การ์ดทางลัด: "ดูโปรโมชั่น" (Megaphone 3D), "ดูกิจกรรม" (Lucky Chest 3D)
   - กล่อง "ชวนเพื่อนรับรายได้" (Affiliate Card) มี input คัดลอกลิงก์พร้อมภาพมือถือทองคำ
5. **Dynamic Section Grid:**
   - ส่วนห้องถ่ายทอดสด / คาสิโนสด (Live Casino Room Cards) พร้อมตัวเลขคนดูแบบเรียลไทม์
   - หมวดหมู่เกมสล็อตยอดนิยม (Game Cards Grid 6-8 คอลัมน์)
   - ผู้ให้บริการเกม (Provider Cards Grid 6 คอลัมน์) ขอบมนพิเศษ 20px
6. **Sidebar Widgets (เฉพาะหน้าจอเดสก์ท็อป):**
   - การ์ดแนะนำเกมแตกดี (Hot Jackpot Banner) ข้อมูลแจ็คพ็อตสะสมพร้อมปุ่ม Play
   - การ์ดกิจกรรมที่น่าสนใจ (Event List)
   - รายการโปรโมชั่นที่น่าสนใจ (Vertical Promotion List)
7. **Floating Action Controls:**
   - ปุ่มเปลี่ยนธีมลอย (Theme Customizer Floating Button) ไอคอนจานสี
   - ปุ่มติดต่อฝ่ายบริการลูกค้า (Live Chat FAB)
   - ปุ่มสลับสถานะสมาชิก (One-Click Demo Switcher)

> 📁 **การจัดโครงสร้างโค้ด Layout (`components/layout/`):**  
> คอมโพเนนต์โครงสร้างหลักทั้งหมดถูกแยกเก็บไว้ในโฟลเดอร์ `components/layout/` เพื่อความเป็นระเบียบและง่ายต่อการบำรุงรักษา:  
> - `components/layout/HeaderBar.tsx` (แถบนำทางส่วนหัว, Search, Auth Controls)
> - `components/layout/CategoryNav.tsx` (แถบเลือกหมวดหมู่ 13 หมวดแนวนอน)
> - `components/layout/JackpotSidebar.tsx` (กล่องแนะนำแจ็คพ็อต, กิจกรรม, และโปรโมชั่นด้านข้าง)
> - `components/layout/FloatingControls.tsx` (ปุ่มควบคุมลอยมุมจอ: สลับธีม, แชทสด, สลับสถานะสมาชิก)
> - `components/layout/Footer.tsx` (ส่วนท้ายเว็บไซต์, แบรนด์, ธนาคาร, ใบรับรอง)
> - `components/layout/index.ts` (รวมศูนย์การ Export สะดวกต่อการ Import)

---

## 1.1 สถาปัตยกรรมการออกแบบ Mobile-First เป็นอันดับแรก (Mandatory Mobile-First Architecture)

ระบบ UI ทั้งหมดต้องถูกออกแบบและพัฒนาโดยยึด **"Mobile-First เป็นอันดับแรกสุดเสมอ (Priority #1)"** โดยให้ความสำคัญกับประสบการณ์ผู้ใช้บนสมาร์ทโฟนก่อนที่จะขยายผลสู่จอใหญ่:

### 1. Viewport Breakpoints & การไต่ระดับหน้าจอ
- **Mobile Base (Viewport 360px – 430px):** เป็นจุดตั้งต้นของทุกคอมโพเนนต์ ใช้คลาสพื้นฐานของ Tailwind CSS โดยไม่ใส่ breakpoint prefix
- **Small Tablet (`sm:` ≥ 640px):** เริ่มขยายแถบ Header ให้กว้างขึ้น และเพิ่มคอลัมน์การ์ด
- **Tablet (`md:` ≥ 768px):** กาง Quick Action Cards ออกเป็น 12 คอลัมน์ และเริ่มแสดงแถบเครื่องมือเต็มรูปแบบ
- **Desktop / Laptop (`lg:` ≥ 1024px, `xl:` ≥ 1280px):** แสดง Sidebar ขวา (Jackpot, Events, Promos) และแสดง Grid เกม 5-6 คอลัมน์

### 2. หลักการเขียน Tailwind CSS แบบ Mobile-First
- **กฎเหล็ก:** เขียน Class พื้นฐานสำหรับ Mobile เสมอ (เช่น `w-full flex-col px-3 py-2 text-xs grid-cols-2`) แล้วค่อยใช้ Prefix `sm:`, `md:`, `lg:`, `xl:` ในการปรับแต่งขนาดจอใหญ่ **ห้ามเขียนเดสก์ท็อปก่อนแล้วพยายามย่อลงมือถือโดยเด็ดขาด**

### 3. Touch Ergonomics & Thumb Zone (ความสะดวกในการสัมผัสด้วยนิ้วมือ)
- **ขนาด Touch Target ขั้นต่ำ:** ปุ่มกด (`<button>`), ช่อง Input, และลิงก์นำทางทุกจุดบนมือถือต้องมีขนาดความสูงไม่ต่ำกว่า `40px – 44px` (`h-10` ถึง `h-11`) เพื่อให้กดได้แม่นยำ ไม่ติดขัด
- **Thumb Zone Safety:** ปุ่มลอย Floating FAB (สลับธีม, แชทสด, สลับสถานะ) ต้องวางไว้ชิดขอบล่างขวาที่มีระยะห่างเหมาะสม เพื่อให้นิ้วโป้งสัมผัสได้ทันทีโดยไม่ต้องเอื้อม

### 4. การปัดเลื่อนแนวนอนแบบ Touch-Friendly (Horizontal Swipe)
- แถบเลือกหมวดหมู่ (`CategoryNav`) บนมือถือต้องรองรับการปัดเลื่อนแนวนอนได้อย่างลื่นไหล (`overflow-x-auto scrollbar-none snap-x`) พร้อม Safe Padding ด้านซ้ายขวา ป้องกันตัวหนังสือชิดขอบจอ

### 5. ลำดับคอลัมน์แบบ Progressive Grid (Grids Progression)
- **การ์ดเกมสล็อต (`GameCard`):** 
  - Mobile (< 640px): `grid-cols-2` (2 คอลัมน์ ภาพชัดเจน ไม่เบียด)
  - Small Tablet (≥ 640px): `sm:grid-cols-3`
  - Tablet (≥ 768px): `md:grid-cols-4`
  - Desktop (≥ 1280px): `xl:grid-cols-5`
- **การ์ดค่ายเกม (`ProviderCard`):**
  - Mobile (< 640px): `grid-cols-2` (สี่เหลี่ยมจัตุรัส 1:1 ชัดเจน)
  - Tablet (≥ 768px): `md:grid-cols-4`
  - Desktop (≥ 1024px): `lg:grid-cols-6`

### 6. Zero Horizontal Overflow (ไร้ขอบล้นแนวนอน 100%)
- บนขนาดหน้าจอมือถือ (360px, 375px, 390px, 414px) ต้องไม่มีแถบเลื่อนแนวนอนที่ไม่ตั้งใจเด็ดขาด ทุกองค์ประกอบต้องพอดีกับความกว้างหน้าจอ

---

## 2. ระบบสีและชุดตัวแปร CSS (Color System & Theme Tokens)

ระบบสีของ Legend Pro ควบคุมผ่าน CSS Custom Properties (`var(--...)`) ซึ่งรองรับระบบ Dynamic Theme Switching มากกว่า 30 ธีม

### 2.1 โครงสร้างตัวแปรพื้นฐานระดับระบบ (Global CSS Variables)
```css
:root {
  /* Core Brand Colors (Graphite + Deep Yellow Theme) */
  --Main-Primary: #f9c93c;              /* สีหลักองค์ประกอบ (Deep Yellow: badge, heading, icon, indicator) */
  --Main-Primary-Light: #fde08a;        /* เหลืองเข้ม (Amber)สำหรับ Gradients/Highlight */
  --Main-Primary-Dark: #d6990a;         /* เหลืองทองเข้ม */
  --Main-Secondary: #f5c43a;            /* สีรอง (ทองอ่อน) */

  /* Background & Surface System (เทาดำไล่เฉด — ห้ามมีโทนม่วง) */
  --body-bg: #0a0a0b;                  /* สีพื้นหลังเว็บไซต์ระดับล่างสุด */
  --BG-Surface-Lighter: #111113;       /* พื้นผิวเลเยอร์บน */
  --BG-Surface-Darker: #0a0a0b;        /* พื้นผิวเลเยอร์ลึก */
  --BG-Surface-plane: #18181b;         /* พื้นผิวเรียบมาตรฐาน */
  --BG-Sidebar-Shadow: #18181b;        /* สีสำหรับเงาและ Ambient Drop Shadow */

  /* Card Color Tokens */
  --card-primary: #18181b;             /* สีพื้นหลังการ์ดหลัก */
  --card-secondary: #111113;           /* สีพื้นหลังการ์ดระดับ 2 / Input BG */
  --card-tertiary: #212125;            /* สีการ์ดระดับลอย / Hover */
  --Card-Lighter: #2a2a30;             /* ขอบหรือสีการ์ดสว่าง */
  --Card-Darker: #0a0a0b;              /* ก้นการ์ดหรือส่วนทึบ */

  /* Text & Icon Tokens */
  --text-primary: #ffffff;             /* ข้อความหลัก สีขาวบริสุทธิ์ */
  --text-secondary: #a0a0a5;           /* ข้อความรอง สีเทาอ่านง่าย */
  --text-tertiary: #6b6b72;            /* ข้อความระดับสาม / Placeholder */
  --Text-Icon-Title: #ffffff;          /* สีหัวเรื่อง */
  --Text-Icon-Body: #cccccc;           /* สีเนื้อหา */
  --Text-Icon-Highlight: #f9c93c;      /* สีข้อความเน้นพิเศษ (Deep Yellow) */
  --text-label-wrapper: #f9c93c;       /* สีตัวอักษรบนหัวข้อ Section (Deep Yellow) */
  --tab-active-text: #ffffff;          /* สีข้อความบนแท็บที่ถูกเลือก */
  --tab-unactive-text: #999999;        /* สีข้อความบนแท็บที่ไม่ได้เลือก */

  /* Status Colors */
  --Status-Success: #10b981;           /* สีเขียวสำเร็จ */
  --Status-Warning: #f59e0b;           /* สีส้มแจ้งเตือน */
  --Status-Error: #ef4444;             /* สีแดงข้อผิดพลาด */
  --Status-Pending: #3b82f6;           /* สีน้ำเงินสถานะรอดำเนินการ */

  /* Interactive Elements */
  --btn-gradient1: #fdf9da;            /* ปุ่มทอง: ขอบบนครีม */
  --btn-gradient2: #e9ba58;            /* ปุ่มทอง: กลางปุ่ม */
  --btn-disabled: #4a4a4e;
  --border-primary: transparent;
  --active-gradient-border: #f9c93c;
}
```

---

### 2.2 การประยุกต์ใช้สำหรับธีม **Graphite + Deep Yellow (เทาดำ-เหลืองเข้ม)** ของโปรเจกต์นี้
> ชื่อโปรเจกต์/โฟลเดอร์ยังเป็น `black-purple` เพื่อไม่ให้ path และ token เดิมพัง แต่ **ธีมปัจจุบันไม่มีสีม่วงแล้ว** ชื่อ token เช่น `--surface-purple` / `--purple-300` เก็บไว้เป็น alias และมีค่าเป็นเทา/เหลืองเข้ม (Amber)ตามตารางด้านล่าง

> ⚠️ **กฎเหล็กสถาปัตยกรรมสี (Color Role Principle):**
> - **Surface หลักและพื้นหลังทั้งหมด = "เทาดำไล่เฉด (Graphite)"** เป็นสีกลาง ไม่มีโทนม่วง/น้ำเงิน ไล่จากดำสุดไปสว่างขึ้นทีละขั้น (`surface-0 → surface-4`)
> - **สีเน้นองค์ประกอบ (Accent) = Deep Yellow `#f9c93c`** ใช้กับ **badge, สีหัวข้อ (heading), ไอคอน, ตัวเลขเน้น, เส้นใต้แท็บ (indicator), ring/border ที่เน้น**
> - **ทอง (Gold gradient) = ปุ่ม Primary และแท็บ Active เท่านั้น** (ดูหัวข้อ 5.0) ห้ามใช้สีม่วง/ฟูเชีย/คราม ที่ใดๆ ใน UI

#### สเกลพื้นผิว (Surface Scale)
| Token | ค่า | การใช้งาน |
|---|---|---|
| `--surface-0` | `#0a0a0b` | พื้นหลังหน้าเว็บ |
| `--surface-1` | `#111113` | Section / Header / Input ลึก |
| `--surface-2` | `#18181b` | การ์ดมาตรฐาน |
| `--surface-3` | `#212125` | การ์ดยกสูง / ช่องกรอก |
| `--surface-4` | `#2a2a30` | Hover |
| `--surface-active` | `#35353c` | พื้นที่เลือก |
| `--border-subtle / default / strong` | `#27272c / #35353c / #4c4c55` | เส้นขอบ (ใช้เท่าที่จำเป็น) |
| `--text-primary / secondary / muted` | `#f8f5f0 / #bcbcc4 / #606068` | ข้อความ |

#### สเกลสีเน้น (Accent — Deep Yellow)
| Token / Tailwind | ค่า | การใช้งาน |
|---|---|---|
| `--accent-primary` · `text-purple-300` | `#f9c93c` | **สีหลัก**: heading, ไอคอน, badge text, indicator |
| `text-purple-400` · `--purple-400` | `#f5be24` | เน้นเข้มขึ้นเล็กน้อย / hover |
| `bg-purple-400` + `text-[#26262a]` | `#f5be24` ทึบ | **พื้น badge / chip** (ตัวอักษรข้างในเป็นเทาเข้ม) |
| `border-purple-500/30` | เหลือง 30% | ขอบ badge / ring |
| `--action-solid` | `#f5c43a` | พื้นทึบของ CTA/แท็บ active แบบเรียบ |

> **Tailwind override:** `app/globals.css` (`@theme`) นิยามสเกล `purple / violet / indigo / fuchsia` ใหม่ทั้งหมด: `50–700` = เหลืองเข้ม (Amber)→ทอง, `800–950` = เทาดำ ดังนั้นคลาส `text-purple-300`, `bg-purple-500/20` ฯลฯ จะแสดงเป็นเหลืองเข้ม (Amber)โดยอัตโนมัติ **เมื่อเขียนโค้ดใหม่ให้ใช้ token/ชื่อคลาสเหล่านี้ ห้ามใส่ hex ม่วง**
> **ข้อควรระวัง:** พื้นเหลืองทึบ (`bg-purple-300…700`, badge, ปุ่ม, avatar) ต้องใช้ตัวอักษร/ไอคอนสี **เทาเข้ม `#26262a`** (`--cta-gold-fg`) เสมอ ห้ามใช้ `text-white` หรือเหลืองอ่อนบนพื้นเหลือง

```css
/* ธีม Graphite + Deep Yellow (tokens.css) */
:root {
  --surface-0: #0a0a0b;  --surface-1: #111113;  --surface-2: #18181b;
  --surface-3: #212125;  --surface-4: #2a2a30;  --surface-active: #35353c;
  --surface-purple: #1d1d21;                       /* alias เดิม → เทา */
  --surface-purple-gradient: linear-gradient(135deg, #3c3c43 0%, #1a1a1e 100%);

  --accent-primary: #f9c93c;                       /* Deep Yellow */
  --purple-300: #f9c93c; --purple-400: #f5be24;    /* alias เดิม → เหลืองเข้ม (Amber) */
  --purple-500: #eaab10; --purple-600: #d6990a;

  --cta-gold-fg: #26262a;                          /* ตัวอักษรบนปุ่มทอง */
  --cta-gold-border: #a3692a;
  --shadow-card-ambient: 0 4px 20px -2px rgba(0, 0, 0, 0.45);
  --shadow-card-hover: 0 14px 30px -4px rgba(0, 0, 0, 0.65);
}
```

---

## 2.3 สถาปัตยกรรม UI สไตล์ Thrill.com Casino: Borderless + High-Radius + Solid Dark Surfaces
> **แหล่งอ้างอิงและมาตรฐาน:** `https://thrill.com/casino`  
> **แกนหลัก 3 ประการ:**
> 1. **Card Rounded ที่โค้งมนสูง (Modern Ultra-Smooth Radius):** การ์ดและคอมโพเนนต์ใช้ความโค้งมนระดับ `16px - 24px` (`rounded-2xl` ถึง `rounded-3xl`) ให้ความรู้สึกพรีเมียม สบายตา ทันสมัยแบบ Next-Gen Web3/Crypto Casino
> 2. **Borderless Style (ไร้เส้นขอบ 100%):** ปลดเปลื้องเส้นขอบแข็ง (1px/2px hard borders) ออกจากการ์ดและคอนเทนเนอร์ทั้งหมด แล้วใช้ **"Solid Surface Contrast"** ร่วมกับ **"Soft Ambient Shadows"** ในการแยกมิติเลเยอร์แทน
> 3. **Solid Style Component BG Surface (พื้นผิวสีทึบเรียบหรู Solid Surfaces):** พื้นผิวของการ์ด กล่องคอนเทนเนอร์ และโมดูล ใช้สีทึบแบบ Solid Matte Tone (หลีกเลี่ยงพื้นหลังเกรเดียนต์ที่รกสายตา) ขับให้ภาพเกมและแสงสีเหลืองเข้ม (Amber)โดดเด่นอย่างชัดเจน

### เปรียบเทียบความแตกต่าง (Legacy CTMX vs. Thrill.com Modern Style)

| มิติการออกแบบ | CTMX สไตล์ดั้งเดิม | Thrill.com Casino Style (แบบใหม่ที่นำมาปรับใช้) |
|---|---|---|
| **เส้นขอบ (Borders)** | ขอบ Gradient 2 ชั้น หนา 2px มีเส้นตัดขอบชัดเจน | **Borderless 100%** (`border: none` / `border-0`), ไร้เส้นตัดสายตา |
| **ความโค้งมน (Radius)** | Game Card `8px`, ปุ่ม `10px`, ค่ายเกม `20px` | **Ultra-Smooth High Radius:** Game Card `16px` (`rounded-2xl`), ค่ายเกม `20px - 24px`, Container `20px` |
| **พื้นผิวการ์ด (Surface BG)** | Radial Gradient ผสม มีความสว่างไม่สม่ำเสมอ | **Solid Matte Surface:** สีทึบเรียบสนิท (`#18181b`, `#212125`) มินิมอล พรีเมียม |
| **การสร้างมิติความลึก (Depth)** | แสงสะท้อน Bevel บนขอบและเส้นเรืองแสงนีออนรอบกรอบ | **Elevation + Ambient Shadow:** แยกชั้นด้วยระดับสีทึบและความนุ่มของ Soft Drop Shadow |
| **Hover Feedback** | กรอบเรืองแสงไฟวิ่งขอบการ์ด | การ์ดยกตัวนุ่มนวล (`translateY(-4px) scale(1.02)`) + เงานุ่มฟุ้ง (`shadow-xl`) |

---

## 3. การวิเคราะห์โครงสร้างการ์ด (Card Components Analysis)

การ์ดในระบบ Black-Purple สไตล์ Thrill.com Casino ได้รับการออกแบบให้โค้งมน ไร้เส้นขอบ และใช้พื้นผิวสีทึบ:

### 3.1 การ์ดค่ายเกม (Provider Card) — *Thrill-Inspired Borderless & Solid Style*
การ์ดผู้ให้บริการ (เช่น PG Soft, Joker, Pragmatic Play) ได้รับการปรับปรุงเป็นสไตล์ **Borderless Ultra-Smooth Rounded (20px - 24px)**:

```css
/* การ์ดค่ายเกมสไตล์ Thrill: Borderless + Solid Dark Charcoal */
.provider-card-thrill {
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 20px;                 /* ความโค้งมน 20px (rounded-[20px]) */
  border: none;                         /* Borderless ไร้เส้นขอบ 100% */
  background-color: var(--surface-solid-card, #18181b); /* สีทึบ Solid Matte */
  box-shadow: var(--shadow-card-ambient); /* มิติเงาลอยนุ่มนวล */
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.25s ease;
  will-change: transform;
}

.provider-card-thrill:hover {
  transform: translateY(-4px) scale(1.02);
  background-color: var(--surface-solid-elevated, #212125); /* สว่างขึ้นแบบสีทึบ */
  box-shadow: var(--shadow-card-hover);
}

.provider-card-image-wrapper {
  aspect-ratio: 1 / 1;                 /* สี่เหลี่ยมจัตุรัส 1:1 */
  width: 100%;
  height: 100%;
  border-radius: inherit;
  overflow: hidden;
  position: relative;
}

/* เงาดำด้านล่างรูปภาพ เพื่อให้โลโก้ค่ายลอยเด่น */
.bottom-gradient {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background: linear-gradient(to top, var(--body-bg) 0%, transparent 100%);
  pointer-events: none;
}
```

---

### 3.2 การ์ดเกม (Game Card / Slot Item Card)
ออกแบบตามมาตรฐาน Thrill.com ด้วย **ขอบโค้งมน 16px (`rounded-2xl`), ไร้ขอบ (`border-0`), และพื้นหลังทึบ Solid Dark Charcoal**:

```css
/* การ์ดเกมสล็อตสไตล์ Thrill Casino */
.game-card-thrill {
  position: relative;
  width: 100%;
  contain: content;
  opacity: 1;
  transform: translateY(0);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
  will-change: transform;
}

.game-card-thrill:hover {
  transform: translateY(-6px) scale(1.03);
  z-index: 10;
  box-shadow: var(--shadow-card-hover);
}

.game-card-wrapper-thrill {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--surface-solid-card, #18181b); /* พื้นผิวสีทึบ ไร้ขอบ */
  border-radius: 16px;                 /* ความโค้งมน 16px (rounded-2xl) */
  border: none;                         /* Borderless ไร้เส้นขอบ */
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 3 / 4;                 /* อัตราส่วนโปสเตอร์ 3:4 */
  box-shadow: var(--shadow-card-ambient);
}

/* รูปภาพเกมข้างใน โค้งมนรับกับกรอบ */
.game-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
  transition: transform 0.4s ease;
}
.game-card-thrill:hover .game-card-image {
  transform: scale(1.05);
}
ออกแบบเพื่อแสดงตัวอย่างเกมสล็อต มีความกระชับ รองรับ Responsive Grid:

```css
/* ถอดรหัส CSS จาก GameCard.D8ExR-qN.css */
.game-card {
  position: relative;
  width: 100%;
  contain: content;
  opacity: 1;
  perspective: 1000px;
  transform: translateY(0);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); /* Bounce Spring */
  will-change: transform;
}

.game-card:hover {
  transform: translateY(-6px) scale(1.03);
  z-index: 10;
}

.game-card-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--card-bg, rgba(0, 0, 0, 0.2));
  border-radius: 8px;                  /* ขอบมน 8px */
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 3 / 4;                 /* อัตราส่วนโปสเตอร์ 3:4 */
}

/* Badge แท็กมุมซ้ายบน */
.tags-container {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 10;
}

.tag {
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  min-width: 32px;
  padding: 2px 6px;
  border-radius: 3px;                  /* มน 3px */
  color: #ffffff;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.4);
}
.tag--hot { background: #e10000; }     /* แดงนีออน */
.tag--new { background: #34a200; }     /* เขียวนีออน */

/* ปุ่มกดหัวใจเกมโปรด (Favorite Button) */
.favorite-button {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
  border-radius: 50%;                  /* วงกลมสมบูรณ์ */
  padding: 6px;
  cursor: pointer;
  z-index: 20;
  transition: transform 0.2s ease, background 0.2s ease;
}
.favorite-button:hover {
  transform: scale(1.15);
  background: rgba(0, 0, 0, 0.7);
}

/* ป้ายแสดงจำนวนคนเล่นสด (Player Counter Badge) */
.live-counter-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  border-radius: 9999px;               /* ทรงแคปซูล */
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 4px;
}
```

---

### 3.3 การ์ดกิจกรรม & โปรโมชั่น 3D (Event Card & Quick Promo)
การ์ดโปรโมชั่นมีลูกเล่นลายคลื่นวงกลมซ้อนฉากหลัง (Backdrop Rings) และโมเดล 3D ลอยตัว:

```css
/* ถอดรหัส CSS จาก EventCard.BkrShu0c.css & EventsCard.BmPkQfFV.css */
.event-card-wrapper {
  position: relative;
  border-radius: 20px;
  border: 2px solid transparent;
  background: 
    radial-gradient(137.89% 100% at 50% 0%, var(--BG-Sidebar-Shadow) 0%, var(--BG-Surface-Darker) 55.29%) padding-box,
    linear-gradient(180deg, var(--BG-Surface-plane) 0%, var(--Main-Secondary) 100%) border-box;
  background-clip: padding-box, border-box;
  overflow: hidden;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* ลวดลายวงกลมโปร่งแสงประดับพื้นหลัง */
.event-card-wrapper::after {
  content: "";
  position: absolute;
  top: 0;
  right: 20%;
  width: 280px;
  height: 140px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0 0 150px 150px;
  pointer-events: none;
}

.event-card-wrapper::before {
  content: "";
  position: absolute;
  top: 40px;
  right: 0;
  width: 130px;
  height: 250px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 150px 0 0 150px;
  pointer-events: none;
}

/* แอนิเมชันลอย 3D (Floating Animation) */
.animate-float {
  animation: float 2.5s ease-in-out infinite;
}
@keyframes float {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-8px) scale(1.03); }
}

/* ข้อความตัวหนังสือทองไล่เฉด */
.text-title-gradient {
  background: linear-gradient(180deg, var(--Main-Primary-Light, #f6db96) 0%, var(--Main-Primary-Dark, #9b7a24) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  font-size: 1.25rem;
}
```

---

### 3.4 การ์ดหัวข้อ Section (Section Header Card)
แถบป้ายหัวข้อแต่ละหมวดหมู่ เช่น "ห้องยอดนิยม", "ค่ายเกมของเรา", "50 เกมฮิตช่วงนี้":

```css
/* ถอดรหัส CSS จาก PCShell.D6YJH8wa.css */
.sections-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(90deg, var(--BG-Surface-Lighter) 0%, var(--BG-Surface-Darker) 100%);
  border-radius: 8px 8px 0 0;          /* มนเฉพาะ 2 มุมบน 8px */
  border-bottom: 2px solid var(--border-primary);
  color: var(--text-label-wrapper);
  font-size: 18px;
  font-weight: 700;
  padding: 10px 16px;
}

.view-all-link {
  color: var(--text-label-wrapper, #d6d6d6);
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
  cursor: pointer;
  transition: color 0.2s ease;
}
.view-all-link:hover {
  color: var(--Main-Primary);
}
```

---

## 4. ระบบความโค้งมนและเส้นขอบ (Border Radius & Border System)

## 4. ระบบความโค้งมนและสถาปัตยกรรมไร้ขอบ (Border Radius & Borderless System)

ปรับใช้ลำดับชั้นความโค้งมนตามมาตรฐานสากลของ **Thrill.com Casino** ผสานกับอัตลักษณ์ Black-Purple:

| ระดับ (Scale) | ค่าความโค้งมน (px) | Tailwind Equivalent | วัตถุที่นำไปใช้งาน (Components) |
|---|---|---|---|
| **Micro** | `4px - 6px` | `rounded-md` | Badge สถานะ (HOT, NEW), เส้นเลื่อนสไลด์ Indicator |
| **Small** | `10px - 12px` | `rounded-xl` / `rounded-[12px]` | **ปุ่มกด Action**, Tag หมวดหมู่ย่อย, Thumbnail ในลิสต์ |
| **Medium / Game Card** | `16px` | `rounded-2xl` / `rounded-[16px]` | **การ์ดเกมสล็อต (`GameCard`)**, กล่องค้นหา (Search Bar) |
| **Large / Containers** | `20px - 24px` | `rounded-3xl` / `rounded-[20px]` | **การ์ดค่ายเกม (`ProviderCard`)**, Promo/Event Cards, Content Wells |
| **Extra Large** | `28px - 32px` | `rounded-[28px]` | Modal Dialogs, Floating Bottom Sheets |
| **Full Pill** | `9999px` | `rounded-full` | แท็บหมวดหมู่ (Pill Tabs), ปุ่ม Favorite, ปุ่มลอย FAB, ป้ายคนดูสด |

### 4.1 สถาปัตยกรรมไร้เส้นขอบ (Borderless & Surface Elevation Philosophy)
ตามแนวทางของ Thrill.com การ์ดและกล่องคอนเทนเนอร์จะไม่ใช้เส้นขอบตัดสายตา (`border: none` / `border-0`):
1. **Zero Border Policy:** ไม่ใส่ `border: 1px solid ...` รอบตัวการ์ด ช่วยให้รูปภาพเกมเต็มตาและหน้าเว็บดูโมเดิร์น ไร้รอยสะดุด
2. **Solid Color Elevation (การแบ่งเลเยอร์ด้วยสีทึบ):**
   - **Canvas Level (ล่างสุด):** `#0a0a0b` (เทาดำเข้ม)
   - **Container / Section Well:** `#111113` (พื้นที่รองรับการ์ด)
   - **Card Surface Level 1:** `#18181b` (ตัวการ์ดเกม / ค่ายเกม)
   - **Card Hover / Active Level 2:** `#212125` (สว่างขึ้นเมื่อถูกโฟกัสหรือโฮเวอร์)
3. **Soft Ambient Shadow (มิติความลึกด้วยเงาฟุ้ง):**
   ```css
   /* มิติเงามาตรฐานของการ์ด (Default State) */
   box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.45);

   /* มิติเงาเมื่อชี้เมาส์ (Hover State) */
   box-shadow: 0 14px 30px -4px rgba(0, 0, 0, 0.65), 0 0 20px -4px rgba(168, 85, 247, 0.15);
   ```

---

## 5. คอมโพเนนต์ปุ่มและการควบคุม (Buttons & Controls)

### 5.0 ปุ่ม Primary และแท็บ Active (Gold Tab) — ใช้ CSS ชุดเดียวกันทั้งระบบ
ค่าสีอ่านจากภาพอ้างอิงจริง (pixel sampling) นิยามใน `app/styles/surfaces.css` (`.gold-tab`) และ `buttons.css` (`.cosmic-cta-primary`)

| ส่วน | สเปก |
|---|---|
| รูปทรง | Pill (`border-radius: 999px`), สูง ~54px, ตัวอักษร 18px/700, gap 8px |
| พื้น | gradient แนวตั้ง `#fdf9da → #f5d98d → #ebc26a → #e9ba58 → #fed159 → #fde977` + overlay แนวนอนโปร่งสีส้ม (ซ้ายเข้มกว่าขวา) |
| ขอบ | `1.5px solid #a3692a` (`--cta-gold-border`) |
| Bevel | `inset 0 1px 0` ครีมด้านบน, `inset 0 -1px 0` เหลืองสว่างด้านล่าง |
| ตัวอักษร / ไอคอน | `#26262a` (`--cta-gold-fg`) |
| เงา | `0 1px 2px rgba(60,28,8,.5)` + glow `0 0 10px rgba(255,178,60,.3)` |

**Variant:** `.gold-tab--cta` (header/deposit), `--compact` / `--compact-lg`, `--pill-tab` (แท็บ เกมฮิต/เล่นล่าสุด/เกมโปรด), `--sidebar` (sidebar หมวดเกมมือถือ แนวตั้ง), `.quick-nav-item-active` (Quick nav ช่องแคบ)

**กฎ:** แท็บ/เมนูที่ Active ทุกจุดต้องใช้ `gold-tab` ชุดนี้ (ไม่สร้างสีเฉพาะที่) · สถานะ inactive ใช้พื้น `--surface-2` ตัวอักษรเทา

**พฤติกรรม Sidebar หมวดเกม (หน้าแรกมือถือ):** กดเมนูไม่เปลี่ยนหน้า คงโครงหน้าแรกไว้และสลับเฉพาะรายการเกมตามหมวด ยกเว้น "หวย" ที่ลิงก์ไปหน้าใหม่ · ไอคอนใช้รูปจาก `public/sidebar-icon/`

### 5.1 ปุ่มหลักใน Header (Auth Buttons)
- **ปุ่ม "เข้าสู่ระบบ" (Primary Solid Button):**
  - Background: `linear-gradient(180deg, #f2cc47 0%, #eb7a13 100%)`
  - Text Color: `#000000` (ดำสนิท ตัวหนา `font-weight: 700`)
  - Border Radius: `10px`
  - Inner Highlight: `box-shadow: inset 0 3px 4px rgba(255, 255, 255, 0.5)`
  - Padding: `8px 20px`
- **ปุ่ม "สมัครสมาชิก" (Secondary Outline Button):**
  - Background: `transparent` หรือ `rgba(255, 214, 0, 0.05)`
  - Border: `1px solid var(--Main-Primary)` (#ffd600)
  - Text Color: `var(--Main-Primary)`
  - Border Radius: `10px`
  - Hover: Background เปลี่ยนเป็น `#ffd600`, ตัวหนังสือเป็นสีดำ

### 5.2 ปุ่มเข้าสู่ระบบผ่าน LINE (Line Login Button)
- Background: `#06C755` (สีเขียวมาตรฐานทางการของ LINE)
- Height: `46px - 48px`
- Border Radius: `10px`
- Typography: สีขาว `#ffffff`, ขนาด `15px`, `font-weight: 600`
- Icon: โลโก้ LINE สีขาวด้านซ้าย

### 5.3 กล่องข้อความและ Input Field (`InputField.DyTQMdK7.css`)
```css
.input-container {
  height: 42px;                        /* ขนาด md */
  background-color: var(--card-secondary, #0d0e10);
  border: 1px solid var(--border-primary, rgba(255, 255, 255, 0.12));
  border-radius: 10px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.input-container:focus-within {
  border-color: var(--Main-Primary);
  box-shadow: 0 0 0 2px rgba(249, 201, 60, 0.25); /* เหลืองเข้ม (Amber)เรืองแสง */
}

.input-field {
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-size: 14px;
  width: 100%;
}
```

---

## 6. หน้าต่างป๊อปอัปและโมดอล (Modals & Dialogs)

### 6.1 หน้าต่างเข้าสู่ระบบ (Login Modal)
- **Overlay Backdrop:** `rgba(0, 0, 0, 0.75)` ร่วมกับ `backdrop-filter: blur(12px)`
- **Modal Box:**
  - Max Width: `460px`
  - Background: `var(--card-primary, #171719)` มีเงาขอบแบบ radial gradient บางเบา
  - Border-radius: `20px`
  - Padding: `32px 24px`
  - Header: โลโก้เว็บไซต์กึ่งกลาง + ปุ่มกากบาทปิด (X) มุมขวาบน
  - Form Fields: ฟิลด์ "บัญชีผู้ใช้ หรือ เบอร์โทรศัพท์", "รหัสผ่าน / PIN" (พร้อมปุ่มเปิด/ปิดรูปลูกตา)
  - Checkbox: "จำฉันไว้" สไตล์โมเดิร์น
  - Divider: เส้นขีดพร้อมคำว่า "หรือ" คั่นกลาง
  - ปุ่มรอง: เข้าสู่ระบบด้วย LINE สีเขียว

### 6.2 หน้าต่างเลือกธีม (Legend Pro Themes Drawer / Modal)
- รองรับธีม 2 โหมด: **Light Themes** และ **Dark Themes**
- แต่ละธีมแสดงเป็นการ์ด 3-Color Swatch Bar:
  - Color 1: Primary Gradient Start
  - Color 2: Primary Gradient End
  - Color 3: Accent / Highlight
  - Background: สีโทนพื้นผิวจริงของธีมนั้น
  - Badge เลือก: วงกลมติ๊กถูกสีฟ้า/ทอง

---

## 7. คู่มือการแปลงสู่ Next.js + Tailwind CSS v4 (Implementation Guide for Black-Purple)

### 7.1 กำหนดตัวแปรใน `app/globals.css`
```css
@import "tailwindcss";

@layer base {
  :root {
    --bg-base: #0a0a0b;
    --surface-1: #111113;
    --surface-2: #18181b;
    --surface-3: #212125;

    --brand-primary: #f9c93c;
    --brand-primary-light: #fde08a;
    --brand-primary-dark: #d6990a;
    --brand-accent: #f5c43a;

    --text-main: #ffffff;
    --text-muted: #a1a1aa;
    --text-sub: #71717a;

    --border-subtle: #27272c;
    --border-accent: rgba(249, 201, 60, 0.5);
  }
}

/* Utilities เสริมสำหรับ Legend Pro Styling */
@utility bg-provider-card {
  background: 
    radial-gradient(137.89% 100% at 50% 0%, #1a1a1a 0%, #0d0d0d 55.29%) padding-box,
    linear-gradient(180deg, #1c1c1c 0%, #f9c93c 100%) border-box;
  background-clip: padding-box, border-box;
}

@utility text-gold-gradient {
  background: linear-gradient(180deg, #f6db96 0%, #9b7a24 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

@utility text-purple-gradient { /* ชื่อเดิม — ตอนนี้เป็นเหลืองเข้ม (Amber) */
  background: linear-gradient(180deg, #fde08a 0%, #f5c43a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

@utility btn-beveled {
  box-shadow: inset 0 4px 6px rgba(255, 255, 255, 0.35);
}
```

### 7.2 ตัวอย่าง Component การ์ดค่ายเกมใน Next.js (React 19)
```tsx
// components/ProviderCard.tsx
import React from "react";
import Image from "next/image";

interface ProviderCardProps {
  name: string;
  logoUrl: string;
  onClick?: () => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ name, logoUrl, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative flex flex-col aspect-square w-full rounded-[20px] border-2 border-transparent bg-provider-card overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(249,201,60,0.25)]"
    >
      <div className="relative w-full h-full p-4 flex items-center justify-center">
        <Image
          src={logoUrl}
          alt={name}
          fill
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#000000] to-transparent pointer-events-none" />
    </div>
  );
};
```

---

## 8. สรุปเช็คลิสต์สำหรับการนำไปพัฒนาต่อ (Key Takeaways)
- [x] **โครงสร้างสี (Graphite Surface):** พื้นผิวทั้งหมดเป็นเทาดำไล่เฉด `surface-0…4` (`#0a0a0b → #2a2a30`) ไม่มีโทนม่วง
- [x] **สี Accent = Deep Yellow `#f9c93c`:** badge, heading, ไอคอน, เส้นใต้แท็บ, ring/border ที่เน้น · พื้นเหลืองใช้ตัวอักษร `#26262a`
- [x] **ปุ่ม Primary / แท็บ Active:** ใช้ `gold-tab` ชุดเดียวกันทั้งระบบ (หัวข้อ 5.0)
- [x] **การ์ดค่ายเกม:** ต้องใช้ Double-gradient border (padding-box + border-box) ขอบมน `20px` ผิวการ์ดสีดำ
- [x] **การ์ดเกม:** ขอบมน `8px`, อัตราส่วน `3:4`, มี Badge สีแดง (`#e10000`) / เขียว (`#34a200`) และปุ่มหัวใจแบบกลม
- [x] **ปุ่มแอ็กชัน:** ขอบมน `10px`, มีเอฟเฟกต์สะท้อนแสงด้านบนด้วย `inset box-shadow`
- [x] **ปุ่ม LINE:** ใช้สีเขียว `#06C755` เสมอ
- [x] **ระบบโมดอล:** ใช้ Dark Glassmorphism ผสม `backdrop-blur` สูง บนพื้นหลังสีดำเข้ม `#141414`

---

## 9. ระบบ Motion (Motion System)

> **หลักการ:** Motion ต้อง *บอกสถานะ* ไม่ใช่ประดับ — ช่วยให้รู้ว่าอะไรกดได้ อะไรเปลี่ยน อะไรใหม่ · เล่นเร็ว เบา และไม่กระตุกบนมือถือ (Mobile-First)

### 9.1 กฎเหล็ก
1. **CSS-first:** ใช้ `transition` / `@keyframes` / `animation-timeline` ไม่เพิ่ม framer-motion/gsap (ประหยัด bundle) — ยกเว้นพวงมาลัยวงล้อ/ตัวนับเลขที่ต้องควบคุมด้วย JS
2. **animate เฉพาะ `transform` และ `opacity`** (GPU) · ห้าม animate `width/height/top/left/box-shadow ขนาดใหญ่/filter: blur` บนรายการยาว · ถ้าต้องขยายความสูง ใช้ `grid-template-rows: 0fr → 1fr`
3. **เคารพ `prefers-reduced-motion`** (มีใน `base.css` แล้ว) — loop ทุกตัว (marquee, pulse, shimmer, float) ต้องหยุด
4. **ห้าม loop เกิน 2 จุดต่อหน้าจอ** และไม่ loop ตัวที่อยู่นอก viewport (`animation-play-state` ผ่าน IntersectionObserver)
5. **ไม่ขวางการใช้งาน:** ไม่ใช้ motion > 400ms กับ interaction ที่ผู้ใช้รอ · modal/sheet ปิดเร็วกว่าเปิด

### 9.2 Tokens (เพิ่มใน `tokens.css`)
```css
:root {
  --motion-instant: 90ms;    /* press / ripple */
  --motion-fast: 160ms;      /* hover, color, tab */
  --motion-base: 240ms;      /* card lift, dropdown, badge */
  --motion-slow: 360ms;      /* modal/sheet เปิด, page enter */
  --motion-out:  200ms;      /* modal/sheet ปิด (เร็วกว่าเปิด) */

  --ease-out:    cubic-bezier(0.22, 1, 0.36, 1);     /* เข้า — ค่าเริ่มต้นเกือบทุกที่ */
  --ease-in:     cubic-bezier(0.4, 0, 1, 1);          /* ออก */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* pop เล็กน้อย: badge, toast, รางวัล */
  --stagger:     40ms;       /* หน่วงต่อ item ในกริด (สูงสุด 8 ตัว → 320ms) */
}
```

### 9.3 Preset (ตั้งชื่อ class ใน `app/styles/motion.css`)
| Preset | พฤติกรรม | เวลา / easing |
|---|---|---|
| `.m-press` | `:active` → `scale(.97)` | instant · ease-out |
| `.m-lift` | hover → `translateY(-4px)` + เงาเข้มขึ้น (เฉพาะ `@media (hover:hover)`) | base · ease-out |
| `.m-fade-up` | เข้า: `opacity 0→1`, `translateY(12px→0)` | base · ease-out |
| `.m-pop` | เข้า: `scale(.85→1)` + opacity | base · ease-spring |
| `.m-sheet` | bottom sheet: `translateY(100%→0)` · ปิด 200ms | slow / out |
| `.m-modal` | modal: `scale(.96→1)` + fade, backdrop fade | slow / out |
| `.m-shimmer` | skeleton: ไล่แสงแนวนอน | 1.4s linear loop |
| `.m-glow-pulse` | glow ทองหายใจ (CTA สำคัญเท่านั้น) | 2.4s ease-in-out loop |
| `.m-tab-slide` | indicator/พื้นทอง tab เลื่อนไปตำแหน่ง tab ใหม่ | fast · ease-out |
| `.m-stagger > *` | ลูกแต่ละตัวหน่วง `calc(var(--i) * var(--stagger))` | base |
| `.m-count` | ตัวเลขนับขึ้น (JS เล็กๆ + `tabular-nums`) | 600ms ease-out |

### 9.4 แผนที่ Motion ต่อ Component

**ระดับ A — ต้องมี (ผลต่อ UX สูง, ทำก่อน)**
| Component | Motion |
|---|---|
| ปุ่มทอง `gold-tab` / `cosmic-cta-primary` / `btn-gold-*` | hover: `brightness(1.05)` + glow; `:active` `m-press`; **loading** = ไล่แสงผ่านปุ่ม (shimmer) แทน spinner เฉยๆ |
| แท็บ active (sidebar หมวดเกม, `--pill-tab`, `CosmicLineTabs`, wallet ฝาก/ถอน) | พื้นทอง/เส้นใต้ **เลื่อน** ไปแท็บใหม่ (`m-tab-slide`) แทนการสลับทันที · ไอคอน `scale(1.08)` |
| `GameLobbySection` — รายการเกมตอนสลับหมวด | กริดเก่า fade-out 120ms → กริดใหม่ `m-fade-up` + `m-stagger` (สูงสุด 8 ตัวแรก) — **หน้าไม่เปลี่ยน** ตามที่กำหนด |
| `GameCard` / `ProviderCard` | hover `m-lift` + รูป `scale(1.04)` · ปุ่ม play overlay fade+pop · ปุ่มหัวใจ: กด → `scale 1→1.3→1` + เติมสีเหลือง |
| Modal: `WalletModal`, `LoginModal`, `CouponModal`, `ThemeCustomizerModal`, `WalletConfirmDialog` | desktop `m-modal`, มือถือ `m-sheet` (ลากลงปิดได้) · backdrop fade · ปิดเร็วกว่าเปิด |
| `MobileMenuDialog` | แผงเลื่อนจากขวา (`--menu-motion-in/out` มีแล้ว) · รายการเมนู stagger 30ms · badge `m-pop` |
| `BottomNav` / `GlobalBottomNav` | ไอคอน active ยกขึ้น 2px + `scale(1.1)` · ปุ่มเมนูกลางมี `m-glow-pulse` เบาๆ |
| Skeleton ทุก list (เกม, ธุรกรรม, โปรโมชั่น) | `m-shimmer` ระหว่างโหลด แล้ว cross-fade เป็นเนื้อหาจริง |

**ระดับ B — ควรมี (เพิ่มความพรีเมียม)**
| Component | Motion |
|---|---|
| `HeroBanner` / `PromoCarousel` | scroll-snap + dot indicator ยืดเป็น pill (width 6→20px ด้วย `transform: scaleX`) · auto-play 5s หยุดเมื่อ hover/touch · slide เปลี่ยนแบบ fade+translate 24px |
| `MarqueeTicker` / `ProviderLogoMarquee` | marquee มีอยู่แล้ว — เพิ่ม pause on hover/focus และหยุดเมื่อนอก viewport |
| `HeaderBar` | scroll ลง: ซ่อนแถบ quick-nav (translateY) / scroll ขึ้น: แสดง · ยอดเงิน เปลี่ยนค่า → `m-count` + แฟลชเหลืองสั้นๆ · กระดิ่งแจ้งเตือน: ใหม่ → สั่น 1 ครั้ง (rotate ±12°) |
| `QuickActionCards`, `PopularHighlights`, `TournamentsSection`, `HallOfFame` | เข้า viewport → `m-fade-up` ครั้งเดียว (IntersectionObserver / `animation-timeline: view()`) |
| `JackpotSidebar` / `MostOnlineSection` | ตัวเลขแจ็คพอต/ผู้เล่น `m-count` + ลูกศรเทรนด์เด้งเมื่อค่าเปลี่ยน |
| `FloatingControls` | เข้ามาเมื่อ scroll > 400px (fade+translateY) · ปุ่มกลับขึ้นบนหมุนลูกศรเมื่อ hover |
| Accordion (โปรโมชั่น, FAQ, รายละเอียด) | ขยายด้วย `grid-template-rows 0fr→1fr` + chevron หมุน 180° |
| Toast / แจ้งเตือน | เลื่อนเข้าจากบน `m-pop` · ค้าง 3s · progress bar บางๆ ด้านล่าง |
| `Breadcrumb`, ลิงก์ข้อความ | เส้นใต้ขยายจากซ้าย (`scaleX 0→1`) |

**ระดับ C — Feature เฉพาะ (ทำเมื่อพร้อม)**
| Component | Motion |
|---|---|
| **วงล้อ** `CosmicFortuneWheel` | หมุน 4–6s `cubic-bezier(0.12, 0.8, 0.2, 1)` (หมุนเร็วแล้วค่อยๆ ช้า) · ตัวชี้ดีดตอนผ่านช่อง · ถูกรางวัล: ช่องชนะกระพริบ + `m-pop` + confetti เหลืองทอง (Canvas เบาๆ ≤ 40 ชิ้น) |
| **เช็คอิน** `check-in` | วันที่เช็คแล้ว: ติ๊กถูก draw (stroke-dashoffset) · วันนี้: `m-glow-pulse` · รับรางวัล: เหรียญเด้งขึ้น |
| **VIP** `VipCircularProgress`, `VipProgressAndMissions`, `VipRankCarousel` | วงแหวน/แถบความคืบหน้า animate จาก 0 → ค่าจริงตอนเข้า viewport (`stroke-dashoffset`) · เลื่อนแรงค์ด้วย scroll-snap + scale ตัวกลาง 1.0 / ข้าง 0.9 · level-up: emblem `m-pop` + แสงกวาด |
| **หวย** (`lottery/*`) | เลือกเลข: ปุ่มเลข `m-press` + ช่องเลขที่เลือก `m-pop` · ใบเสร็จ/สลิปเพิ่มรายการ → slide-in จากขวา · นับถอยหลังรอบ: เลขพลิก (flip) ทุกวินาที · ผลรางวัลออก: ตัวเลขหมุนทีละหลักแล้วหยุด (stagger 120ms) |
| **ธุรกรรม** `transactions/*` | แถวใหม่ fade+slide จากบน, สถานะเปลี่ยน (รอ → สำเร็จ) = badge cross-fade + `m-pop` |
| **ร้านเพชร / แลกเครดิต** | ปุ่ม "แลก" สำเร็จ: เพชรลดลงด้วย `m-count` + เหรียญเครดิตลอยขึ้น |

### 9.5 Page & Route Transition
- เปลี่ยนหน้า: เนื้อหา `m-fade-up` 240ms (ไม่ animate header/bottom nav/sidebar เพื่อให้ shell นิ่ง) — ใช้ View Transitions API (`document.startViewTransition`) ถ้ารองรับ ไม่รองรับก็ไม่ทำ
- Sidebar หน้าแรก: ไม่เปลี่ยนหน้า → ใช้เฉพาะ grid swap ตาม 9.4

### 9.6 สิ่งที่ **ไม่ทำ**
- ไม่ทำ parallax/scroll-jacking · ไม่ทำ hover glow ทุกการ์ดพร้อมกัน · ไม่ทำเสียง · ไม่ animate รูปเกมทั้งกริดตอน scroll (กระตุกบนมือถือ)
- ไม่ใช้สีม่วง/ฟูเชียในเอฟเฟกต์ — glow, confetti, ripple ใช้ **เหลืองเข้ม `#f9c93c` และทอง** เท่านั้น

### 9.7 ลำดับการลงมือ
1. สร้าง `motion.css` + tokens + preset (`m-press`, `m-lift`, `m-fade-up`, `m-pop`, `m-shimmer`) — ครึ่งวัน
2. ระดับ A ตามตารางทั้งหมด (ปุ่ม, แท็บ, grid swap, modal/sheet, skeleton)
3. ระดับ B (carousel, header, count-up, accordion, toast)
4. ระดับ C ทีละ feature (วงล้อ → เช็คอิน → VIP → หวย)
5. ตรวจ: Chrome DevTools Performance บนมือถือจำลอง 4× slowdown (ต้องไม่หลุด 60fps ตอน scroll หน้าแรก) + เปิด reduced-motion ตรวจว่า loop หยุดหมด

### 9.8 สถานะการลงมือ (Implementation Status)
- [x] `app/styles/motion.css` — tokens, keyframes, preset (`m-fade`, `m-fade-up`, `m-pop`, `m-pop-soft`, `m-press`, `m-lift`, `m-shimmer`, `m-glow-pulse`, `m-bell-ring`, `m-heart-pop`, `m-slide-in-right`, `m-tab-slider`) + reduced-motion · import เป็นลำดับสุดท้ายใน `globals-lottery.css`
- [x] นิยาม `.animate-fade-in` / `.animate-scale-up` / `.animate-slide-up` (component เดิมเรียกใช้อยู่แล้วแต่ไม่เคยมี CSS)
- [x] **ระดับ A:** ปุ่มทอง (press + `.is-loading` shimmer) · แท็บเกมฮิต/เล่นล่าสุด/เกมโปรด (พื้นทองเลื่อน) · `CosmicLineTabs` คอลัมน์เท่ากัน (เส้นใต้เลื่อน) · sidebar หมวดเกม (pop เมื่อ active) · สลับหมวด (การ์ด fade-up + stagger ≤ 8) · หัวใจเกม (เด้ง + เติมสี) · modal ทุกตัว (scale-up) · bottom sheet (slide-up) · เมนูมือถือ (slide จากขวา + stagger + badge pop) · BottomNav (ยก + pop, ปุ่มกลาง glow)
- [ ] **ยังไม่ทำ (เดิม):** Skeleton ตามหน้าต่างๆ (ใช้ `.m-shimmer` ได้เลยเมื่อมี loading state) · ระดับ B (carousel, header hide-on-scroll, count-up, accordion, toast) · ระดับ C (วงล้อ, เช็คอิน, VIP, หวย)
- [x] **Exit animation (ขาปิด):** `lib/usePresence.ts` (คง element ไว้ ~220ms หลังสั่งปิด แล้วตั้ง `data-presence="closed"`) + `components/Presence.tsx` (wrapper สำหรับ dropdown/popover) · กฎ exit อยู่ท้าย `motion.css` — `.animate-fade-in`/`.m-fade` fade ออก, `.m-dialog-panel`/`.m-pop` ย่อ+จาง, `.m-slide-in-right` เลื่อนออกขวา, `.animate-slide-up` เลื่อนลงจาง, `.m-dropdown` ยุบขึ้น, `.m-toast` เลื่อนขึ้น
  - ใช้แล้วกับ: WalletModal, LoginModal, SignUpModal, SignUpPickerSheet, CouponModal, ThemeCustomizerModal, WalletConfirmDialog, PendingTransactionDialog, MobileMenuDialog (slideover), TransactionDateRangeDialog, LotteryBetResultDialog, dropdown ผู้ใช้ใน HeaderBar, Toast
  - **เขียน overlay ใหม่:** เรียก `usePresence(open)` แทน `if (!open) return null` แล้วใส่ `data-presence={state}` ที่ root + class enter (`animate-fade-in` ที่ root/backdrop, `m-dialog-panel` ที่ panel) — exit จะทำงานเอง
- [x] **Tab motion ทั้งโปรเจกต์:** (1) พื้นทองเลื่อน `m-tab-slider` — WalletModal แท็บบน, แท็บเกมฮิต/เล่นล่าสุด/เกมโปรด · (2) เส้นใต้เลื่อน `m-line-slider` — WalletModal ฝาก/ถอน + ประวัติ, `LotteryInputModeTabs`, `CosmicLineTabs` (VIP, ธุรกรรม, คืนยอด) · (3) pop เมื่อ active ด้วย CSS ล้วน — ทุก `[role="tab"][aria-selected=true]`, CategoryNav, chips หวย/ราคา/pagination, sidebar ตลาดหวย, quick-nav · (4) เนื้อหาแท็บ `m-fade-up` ตอนสลับใน WalletModal
- [x] **กฎ Modal header:** ปุ่มปิดต้องอยู่ในแถวเดียวกับ grabber (ไม่ใช้ `absolute` ลอยทับแท็บ)

---

## Depth system (border / shadow / bevel)

สูตรเดียวกันทุกโปรเจกต์ (glass · black-purple · lotto · cas) — ไฟล์ `depth.css` (โหลดท้ายสุดใน `globals.css`) เป็นเจ้าของ token และกฎทั้งหมด

- **หลักการ:** มิติมาจากสูตรเล็ก ๆ ที่ใช้ซ้ำ ไม่ใช่เงาใหญ่ — highlight ขอบบน + เงาขอบล่าง + เงาสีธีมแบบ negative spread ใต้ปุ่ม · ไทล์ active = วงแหวนสีธีม + glow · การ์ด = ขอบบาง + เงาอ่อน
- **สี:** ใช้ `--depth-accent` (= `--t-action` ของธีมที่เลือก ถอยไป `--accent-primary` ในธีมเริ่มต้น) — ห้าม hard-code สีทอง
- **เส้นขอบ:** ใช้ `box-shadow` ring (`0 0 0 1px …`) ไม่ใช้ `border` เพื่อไม่ให้ layout ขยับ
- **Token:** `--bevel-top` `--bevel-bottom` `--depth-hairline` `--depth-gloss` `--shadow-btn` `--shadow-btn-pressed` `--shadow-card` `--shadow-card-hover` `--shadow-tile` `--shadow-tile-active` `--shadow-nav`
- **ใช้กับ:** ปุ่มหลัก/รอง · ไทล์หมวดเกม · การ์ดเกม/ค่าย (`.depth-card`) · พื้นผิว (`glass-card--soft` / `soft-card`) · หัวแถวเกม · bottom nav (แถบ + ไอเทม active)
- **ความเข้ม "ปานกลาง":** highlight .22 · เงาใช้ spread ติดลบ · glow เฉพาะไทล์ active — เพิ่ม/ลดที่ `:root` ของ `depth.css` จุดเดียว
- **แทนที่กฎเดิม:** หัวข้อ "Borderless 100%" และการปิดเงาทั้งแอปถูกยกเลิก — กฎ `[class*="shadow-["]{box-shadow:none}` ใน `themes-static.css` ถูกลบ และ token `--shadow-card/elevated/float/purple*` เป็นค่าจริงจาก `depth.css`
- **คงไว้:** ไม่มี animation วนซ้ำ · hover ยก (`translateY`) ใช้เฉพาะการ์ด ไม่ใช้กับแถบเมนู
