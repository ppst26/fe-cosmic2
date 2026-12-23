## มาตรฐานปัจจุบันของโปรเจกต์

- ใช้ Black-Purple ใน repository นี้เป็นมาตรฐานหลักของโปรเจกต์ โดยยึด `design.md` และโทเคนที่ใช้งานจริงเป็นข้อกำหนดด้าน UI ทั้งมือถือและเดสก์ท็อป
- พัฒนางานใน `black-purple` โดยใช้ branch `design/black-purple-redesign` เป็นแหล่งอ้างอิงดีไซน์ล่าสุด ไม่แก้ไฟล์ใน `glass` และไม่คัดลอก `.env` แผน monorepo พักไว้ก่อน
- ใช้หน้าและ component ที่ทำงานจริงบน branch นี้ร่วมกับ `design.md` และ token ปัจจุบันเป็นต้นแบบ ห้ามใช้ไฟล์ mock, ภาพตัวอย่างเก่า, build cache หรือ branch เก่าเป็น reference เว้นแต่ผู้ใช้ระบุให้ใช้
- รักษาพฤติกรรมและ logic ที่ใช้งานอยู่ หลีกเลี่ยงการ refactor ที่ไม่เกี่ยวกับงาน ใช้ component และ token กลางก่อนเพิ่มข้อยกเว้นเฉพาะหน้า
- `glass` เป็นแหล่งอ้างอิงเดิมเมื่อจำเป็น การตัดสินใจและกฎใหม่ของโปรเจกต์ให้ยึด repository นี้และคำสั่งล่าสุดของผู้ใช้

## ขอบเขตงาน UI ของ Black-Purple เทียบกับ https://cm-staging.cc/

- ยึดเว็บอ้างอิงเป็นต้นแบบทุกหน้าและทุก Component รวมถึง Bottom Sheet, Dialog, Modal, Popover, Drawer, Dropdown, Tooltip, เมนู และ UI ลอยทุกชั้น ทั้งมือถือและเดสก์ท็อป ยกเว้นตัวหน้า Home (/) ตามคำสั่งเดิม หน้าต่างที่ใช้ร่วมกันให้ปรับที่ Component กลางโดยไม่แก้ตัวหน้า Home
- คงเฉพาะโทเคนสี พื้นผิว (surface) และเลย์เอาต์หลักของ Black-Purple ส่วนโครงสร้างภายใน ขนาด สัดส่วน ระยะห่าง การจัดวาง ลำดับข้อมูล ข้อความ ไอคอน ตำแหน่งปุ่ม และการเคลื่อนไหว ให้เทียบกับเว็บอ้างอิง ไม่ยึดรูปแบบหน้าต่างเดิมเป็นข้อจำกัด
- ไล่ตรวจจากทุกจุดที่กดได้ว่าต้องเปิด Component ใด แสดงข้อมูลอะไร เปิดซ้อนหรือแทนที่อย่างไร ย้อนกลับ ปิด ยกเลิก ยืนยันแล้วไปไหน และข้อมูลใดต้องเปลี่ยนตาม ตรวจทั้งก่อนและหลังเข้าสู่ระบบ รวมถึงสถานะโหลด ว่าง ผิดพลาด และสำเร็จ
- ใช้ API จำลองได้ โดยให้ข้อมูล กฎธุรกิจ และการส่งต่อสถานะตรงกับสิ่งที่ตรวจได้จากเว็บอ้างอิง แยกสิ่งที่สมมติหรือยังไม่ได้ตรวจออกจากผลที่ยืนยันแล้ว ทดสอบจากปุ่มจริงและเทียบภาพทั้งสองขนาดหน้าจอก่อนสรุปผล

## เชื่อมต่อ back-end

- อ่านก่อน: `docs/api/shared-backend-layer.md` (มาตรฐานร่วม · ตารางตำแหน่งไฟล์) · `docs/api/backend-integration.md` + skill `agent/skills/cosmicbet-backend/SKILL.md`
- component เรียกเฉพาะ hook ใน `app/hooks/api/*` · ต่อ API จริงแก้เฉพาะ body ใน `lib/api/*` ด้วย `apiFetch` (ห้าม `fetch()` ตรง)
- ชั้นเชื่อม backend และ API ของ repository นี้เป็นมาตรฐานที่ใช้พัฒนา ตรวจ `backend-layer.manifest.json` และ `lib/api/backendLayer.test.ts` ก่อนแก้ เพราะเทสต์ปัจจุบันยังตรวจ hash จาก glass หากต้องเปลี่ยนไฟล์ที่อยู่ใน manifest ให้ปรับกลไกตรวจสอบและทดสอบให้สอดคล้องกับมาตรฐานใหม่ในงานนั้น
- ESLint (`eslint.backend-layer.mjs`): UI ห้าม `fetch()` / import `apiFetch` · import `*MockData` ตรงขึ้น warning

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
