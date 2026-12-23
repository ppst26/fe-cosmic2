# Performance: Black-Purple

วัดจาก production build แยกใน `.next-perf` เพื่อไม่รบกวน dev server หรือ HMR โดยใช้ Lighthouse 13.6.0 บน Chrome เครื่องเดียวกัน เปรียบเทียบ URL และ mobile/desktop profile เดียวกัน ไม่มีการตรวจจับ Lighthouse เพื่อซ่อน UI

## การเปลี่ยนแปลง

- เปิด Next Image optimization ทั่วโปรเจกต์ ส่ง WebP ตามความกว้างและ DPR ของหน้าจอ กำหนด `sizes` ให้ hero, การ์ดเกม, เมนู, โลโก้ และรูปย่อย ใช้ eager/high priority เฉพาะภาพแรกที่จำเป็น
- ภาพยังใช้ไฟล์และดีไซน์เดิม การเปลี่ยนรูปบน CDN ต้องเปลี่ยนชื่อหรือ version ใน URL เพราะภาพที่ optimize มี cache 30 วัน กำหนด origin รูปจริงผ่าน `NEXT_PUBLIC_IMAGE_HOSTS` เดิม ไม่เปิด wildcard ทั้งอินเทอร์เน็ต
- โหลดโค้ดเมนูมือถือ/เดสก์ท็อปและ hub modal เมื่อเปิดครั้งแรก เก็บ component หลังเปิดไว้เพื่อรักษาสถานะและ closing transition แยก lottery content ออกจากเส้นทางเริ่มต้นของ Home
- Link กลางหยุด prefetch ทุกลิงก์เพียงเพราะอยู่ใน viewport เปลี่ยนเป็น hover/focus สำหรับ public routes รักษา explicit `prefetch`, locale และ auth guard เดิม ไม่อุ่น protected routes
- API speculative prefetch ใช้คิวพร้อมกันสูงสุด 2 งานต่อ SWR cache, deduplicate key, ข้าม Save-Data/2G และไม่เขียนทับข้อมูลจาก foreground request ส่วนการโหลดข้อมูลที่ผู้ใช้เปิดจริงยังทำทันที
- โหลดฟอนต์ CMThai เดิมผ่าน `next/font/local` พร้อม preload ไฟล์ที่ใช้จริง หยุด preload Noto ที่ไม่ได้ใช้ในดีไซน์เริ่มต้น แต่ยังเก็บ fallback สำหรับภาษาอื่น
- Tailwind สแกนเฉพาะ source ที่ใช้งานจริง ไม่รวม HTML mock/export ใน workspace
- หยุด autoplay เมื่ออยู่นอก viewport/แท็บถูกซ่อน และเคารพ reduced motion; ลงทะเบียน service worker หลัง window load เพื่อลดการแย่งทรัพยากรเริ่มต้น
- จองพื้นที่ grid ระหว่างโหลดค่ายเกม ลดการเลื่อน footer เมื่อ API ตอบกลับ ทั้งสล็อต คาสิโน กีฬา ยิงปลา และเกมไพ่ที่ใช้ component ร่วม
- เปิด pinch zoom, เพิ่มพื้นที่กดรายการโปรด, แก้ heading/accessible name และ contrast ของ HOT badge

## ผลก่อน/หลังในเครื่องพัฒนา

ตารางนี้เป็นตัวอย่างการวัดก่อนเปลี่ยนและรอบตรวจหลังเปลี่ยนล่าสุด ไม่ใช่ median 3 ครั้ง คะแนนอาจแกว่งตาม CPU/Chrome/cache จึงให้ใช้คำสั่งด้านล่างวัดซ้ำก่อน release:

| หน้า / profile | Performance ก่อน → หลัง | LCP ก่อน → หลัง | Transfer KiB ก่อน → หลัง |
|---|---:|---:|---:|
| Home / mobile | 57 → 64 | 15.3s → 7.6s | 3196 → 1207 |
| Slots / mobile | 44 → 69 | 7.8s → 4.7s | 1683 → 806 |
| ตลาดหวย / mobile | 70 → 71 | 5.6s → 5.7s | 836 → 703 |
| ผลหวย / mobile | 70 → 93 | 6.7s → 2.1s | 1045 → 694 |
| Promotions / mobile | 54 → 58 | 18.2s → 9.4s | 4227 → 1569 |
| Home / desktop | 89 → 96 | 2.2s → 1.4s | 3927 → 1201 |

Accessibility / Best Practices / SEO ของทั้ง 6 กรณีหลังแก้ได้ 100/100/100 ส่วน Performance ยังไม่ถึง 90 ทุกหน้า Slots CLS จาก 1.000 เหลือ 0.089; ข้อมูลที่ Home mobile โหลดลดประมาณ 62% ตารางหวยที่ LCP ใกล้เดิมไม่นับว่าเร็วขึ้นจากคะแนนต่างเพียง 1 จุด

หลักฐานใน `performance-reports/`: `before-*.json`, `verified-{home,slots,promotions}-mobile.json`, `verified-home-desktop.json`, `final-{lottery,results}-mobile.json` และรายงาน waterfall แยกราย request การเปิด canonical `/en` เพิ่มอีกครั้งได้ Home mobile 69 แต่ไม่ใช้แทนค่า 64 ในตาราง เพราะ URL ต่างจาก baseline

ตรวจสอบ: production build และ TypeScript ผ่าน, unit tests 163/163 ผ่าน, Chrome ตรวจ carousel ไป/กลับ, menu เปิด/ปิด/เปิดใหม่, promotions modal, ไม่มี horizontal overflow และไม่มี page runtime error ทั้ง Doom/Matcha ที่ 390px และ 1440px; smoke test 16 public routes ได้ HTTP 200 ไม่ได้ทดสอบการทำรายการเงินจริง

ESLint เฉพาะไฟล์ที่แตะยังพบข้อผิดพลาดเดิม `react-hooks/set-state-in-effect` ใน `HotJackpotRecommend.tsx` (ตัวเลข jackpot จำลอง) และ 3 warnings เดิมใน HeaderBar/LobbyCategorySidebar ไม่ได้เปลี่ยน logic ของตัวเลขเพื่อแก้ lint ในงานนี้

## คำสั่งรันซ้ำ

ใช้สอง terminal ใน `black-purple`:

```powershell
npm run perf:build
npm run perf:start
```

```powershell
$env:PERF_LABEL = 'candidate'
npm run perf:audit
npm run perf:report
```

`perf:audit` ใช้ Lighthouse 13.6.0 ผ่าน npm exec (ครั้งแรกต้องมี network), Chrome ที่ติดตั้งอยู่ และวัดตามลำดับเพื่อลดการแย่ง CPU ค่าเริ่มต้น 3 ครั้งต่อกรณี: Home mobile/desktop, slots, ตลาดหวย, ผลหวย และ promotions hub ใช้ median ในการตัดสิน ไม่เลือกเฉพาะคะแนนสูงสุด

ตั้ง `PERF_RUNS=1` สำหรับตรวจเบื้องต้น, `PERF_PORT` สำหรับเปลี่ยนพอร์ต หรือ `PERF_BASE_URL` เพื่อวัด staging ของเราเอง ตั้ง `LIGHTHOUSE_CLI` เป็น absolute path ของ `lighthouse/cli/index.js` ได้ถ้ามีติดตั้งไว้แล้ว ตรวจ version ให้ตรงกัน

ไฟล์อยู่ใน `performance-reports/` (gitignored): HTML/JSON ของ Lighthouse, `summary.md` รวมค่าทุกครั้ง และ `*-waterfall.csv` แสดง request, priority, เวลา และ bytes รายงานอาจมี URL/ข้อมูลหน้าที่เข้าถึง จึงไม่ commit รายงานดิบหรือ auth cookies

ใช้ canonical route เมื่อวัดใหม่ เช่น `/en` หรือ `/` พร้อม locale ที่ต้องการ ไม่ใช้ `/th` ซึ่ง redirect ผ่าน `/` ตามนโยบาย locale ของแอป รอบก่อน/หลังในงานนี้ใช้ `/th` เหมือนกันทั้งคู่และ Chrome เลือก `/en`; จึงรวมต้นทุน redirect ไว้ ไม่หักออกจากคะแนน

## ขอบเขตและเกณฑ์

การปรับ shared image pipeline, font, navigation, API prefetch และ modal loader มีผลทั้งโปรเจกต์ แต่คะแนนที่รายงานยืนยันเฉพาะหน้าที่วัด ไม่แทนทุก locale, ทุก market, session ที่ล็อกอิน หรือข้อมูลจริงจาก backend

เป้าหมายระยะต่อไปบน production: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms ที่ percentile 75; Lighthouse ใช้ TBT เป็น lab diagnostic และไม่ได้ยืนยัน INP จากผู้ใช้จริง เก็บ Core Web Vitals จาก production ควบคู่กับ Lighthouse บน mobile/desktop และทดสอบ cold image cache ด้วย

ผล local ไม่ใช่คะแนน PageSpeed Insights ของเว็บที่ deploy: CDN, server region, TLS, backend latency, cache และเครื่องผู้ใช้ยังมีผล ห้าม cache response ส่วนตัวเพื่อเพิ่มคะแนน และห้ามถอด flow, แบนเนอร์, ธีม หรือเนื้อหาที่ผู้ใช้ต้องใช้เพื่อให้คะแนนสูงขึ้น

รายการที่ยังต้องติดตาม: Home/promotions บน Slow 4G ยังมี LCP สูง, การเปิด install banner หลัง hydration มี CLS เล็กน้อย และ global stylesheet ยังมี CSS เฉพาะฟีเจอร์ ควรวัด trace และแยกขอบเขตเพิ่มพร้อม regression ของ modal ก่อนลด CSS ต่อ

อ้างอิง: [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring), [Next Image](https://nextjs.org/docs/app/api-reference/components/image), [Next lazy loading](https://nextjs.org/docs/app/guides/lazy-loading)
