/**
 * ไอคอนเมนู 3 ขีด — ความยาวแต่ละเส้นขยับสั้น/ยาวตลอดเวลา (คนละจังหวะ) · open: หยุดแล้วรวมเป็นรูป X
 * keyframes อยู่ใน app/styles/motion.css (menu-bar-a/b/c) · ใช้ใน HeaderBar ปุ่มเมนูผู้ใช้ฝั่ง desktop
 */
export function AnimatedMenuIcon({ open }: { open: boolean }) {
  const bar =
    "menu-bar absolute left-0 h-[2.5px] rounded-full bg-current transition-[top,transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]";
  return (
    <span className="relative block h-[18px] w-[24px] text-white" aria-hidden="true">
      <span
        className={`${bar} top-0 ${open ? "top-[7.75px] w-full rotate-45" : "menu-bar--a"}`}
      />
      <span
        className={`${bar} top-[7.75px] ${open ? "w-0 opacity-0" : "menu-bar--b"}`}
      />
      <span
        className={`${bar} top-[15.5px] ${open ? "top-[7.75px] w-full -rotate-45" : "menu-bar--c"}`}
      />
    </span>
  );
}
