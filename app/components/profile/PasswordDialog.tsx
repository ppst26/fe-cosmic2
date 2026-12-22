"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useLocale } from "@/lib/i18n/navigation";

export function PasswordDialog({ close }: { close: () => void }) {
  const en = useLocale() === "en";
  const panel = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState([false, false, false]);
  const [status, setStatus] = useState("");
  const labels = en ? ["Current password", "New password", "Confirm new password"] : ["รหัสผ่านปัจจุบัน", "รหัสผ่านใหม่", "ยืนยันรหัสผ่านใหม่"];
  useEffect(() => {
    const node = panel.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog ref={panel} aria-labelledby="password-heading" onCancel={close} onKeyDown={event => event.stopPropagation()}
    className="m-dialog-panel m-auto w-[min(440px,92vw)] rounded-[var(--radius-panel)] bg-[var(--bg-surface)] p-5 text-[var(--text-primary)] backdrop:bg-[var(--dialog-overlay-bg)]">
    <header className="flex items-center justify-between">
      <h2 id="password-heading" className="text-lg font-bold">{en ? "Change password" : "เปลี่ยนรหัสผ่าน"}</h2>
      <button aria-label={en ? "Close" : "ปิด"} onClick={close}><X/></button>
    </header>
    <p className="my-3 text-xs text-[var(--text-secondary)]">{en ? "Preview only. Use test values. Your password will not change." : "ฟอร์มจำลอง กรุณาใช้ข้อมูลทดสอบเท่านั้น รหัสผ่านจริงจะไม่เปลี่ยน"}</p>
    <form autoComplete="off" className="space-y-4" onChange={() => setStatus("")} onSubmit={event => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      if (!fields.get("0") || !fields.get("1") || !fields.get("2")) {
        setStatus(en ? "Please enter your password" : "กรุณากรอกรหัสผ่าน");
        return;
      }
      if (fields.get("1") !== fields.get("2")) {
        setStatus(en ? "Passwords do not match" : "ยืนยันรหัสผ่านใหม่ไม่ตรงกัน");
        return;
      }
      if (fields.get("0") === fields.get("1")) {
        setStatus(en ? "Choose a different password" : "รหัสผ่านใหม่ต้องต่างจากรหัสผ่านปัจจุบัน");
        return;
      }
      event.currentTarget.reset();
      setStatus(en ? "Preview complete. Password unchanged." : "ตรวจรูปแบบแล้ว ยังไม่ได้เปลี่ยนรหัสผ่านจริง");
    }}>
      {labels.map((label, i) => <div key={label}>
        <label className="text-sm" htmlFor={"password-" + i}>{label}</label>
        <div className="mt-1 flex items-center rounded-[var(--radius-control)] bg-[var(--bg-input)] px-3 focus-within:ring-2 focus-within:ring-[var(--focus-ring)]">
          <input id={"password-" + i} className="h-12 min-w-0 flex-1 outline-none" type={shown[i] ? "text" : "password"} name={String(i)} maxLength={72} aria-required="true"/>
          <button type="button" aria-label={shown[i] ? (en ? "Hide password" : "ซ่อนรหัสผ่าน") : (en ? "Show password" : "แสดงรหัสผ่าน")} onClick={() => setShown(values => values.map((v,j) => j === i ? !v : v))}>{shown[i] ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
        </div>
      </div>)}
      <p role="status" className="text-sm text-[var(--text-secondary)]">{status}</p>
      <button className="button-dark-purple h-12 w-full">{en ? "Save password" : "บันทึกรหัสผ่าน"}</button>
    </form>
  </dialog>;
}
