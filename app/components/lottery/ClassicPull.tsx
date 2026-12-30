"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { useMemberSlips } from "@/app/hooks/api/pendingSlipRange";
import { useMemberSession } from "@/app/hooks/api/memberSession";
import { bangkokToday } from "@/lib/lottery/resultDates";
import { parseDateOnly } from "@/lib/lottery/slipRange";
import { lotteryPlayMarketMeta } from "@/lib/lottery/resolvePlayRound";
import { useLocale } from "@/lib/i18n/navigation";
import { LotteryDatePicker } from "./LotteryDatePicker";
import { useLotteryI18n } from "./useLotteryI18n";
import { ClassicPicker } from "./ClassicPicker";
import type { Choice, PickLine, Row, Saved } from "./classicDraft";

interface Props {
  owner: string;
  types: Choice[];
  rows: Row[];
  close: () => void;
  load: (lines: PickLine[]) => void;
}

export function ClassicPull({ owner, types, rows, close, load }: Props) {
  const locale = useLocale();
  const en = locale === "en";
  const { t } = useLotteryI18n();
  const [tab, select] = useState(2);
  const [date, setDate] = useState(bangkokToday);
  const [name, rename] = useState("");
  const [draft, change] = useState<Row[]>([]);
  const saved = useMemberSession<Saved[]>("lottery-number-sets:" + owner, [],
    v => Array.isArray(v) && v.every(s => typeof s?.name === "string" && Array.isArray(s.lines)));
  const history = useMemberSlips(tab === 1);
  const previous = history.data?.filter(s => new Date(s.purchasedAt).toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" }) === date);
  const creating = tab === 3;
  const cancel = () => { rename(""); change([]); select(2); };
  const dismiss = creating ? cancel : close;
  const panel = useMemberDialog(true, dismiss);
  const title = creating ? en ? "Create number set" : "สร้างเลขชุดใหม่" : en ? "Import slip" : "ดึงโพย";
  const tabs = en ? ["Save set","Previous slips","Number sets"] : ["บันทึกเลขชุด","ดึงโพยที่เคยแทง","รายการเลขชุด"];
  const source = creating ? draft : rows;
  const duplicate = saved.data.some(s => s.name === name.trim());
  return createPortal(<div className="classic-overlay" onMouseDown={e => { if (e.target === e.currentTarget) dismiss(); }}>
    <div ref={panel} role="dialog" aria-modal="true" aria-label={title} className={"classic-board cb-dialog cb-panel " + (creating ? "cb-create" : "")}>
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{title}</h2>
        <button aria-label={en ? "Close" : "ปิด"} onClick={dismiss} className="grid w-8 place-items-center"><X size={18}/></button>
      </header>
      {!creating && <div className="grid grid-cols-3 gap-1 text-xs">{tabs.map((label,i) =>
        <button key={label} aria-pressed={i === tab} onClick={() => select(i)}>{label}</button>)}</div>}
      {tab === 2 ? <>
        <div className="flex items-center justify-between">
          <b>{tabs[2]}</b><button className="px-2 text-sm" onClick={() => { rename(""); select(3); }}>{en ? "+ Create set" : "+ สร้างเลขชุด"}</button>
        </div>
        {!saved.data.length && <p className="py-6 text-center text-[var(--text-secondary)]">{en ? "No number sets yet" : "ยังไม่มีรายการเลขชุด"}</p>}
        {saved.data.map(s => <button key={s.name} onClick={() => load(s.lines)}>{s.name} ({s.lines.length})</button>)}
      </> : tab === 1 ? <>
        <div className="flex items-center justify-between">
          <span>{en ? "Choose date" : "เลือกวันที่"}</span>
          <div className="w-44"><LotteryDatePicker value={date}
            label={parseDateOnly(date)?.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" }) ?? date}
            clear={() => setDate(bangkokToday())} onSelect={setDate}/></div>
        </div>
        {previous?.map(s => <button key={s.id} className="flex items-center justify-between gap-2 p-2 text-left text-sm" onClick={() => load(s.lines)}>
          <span><b>{t(lotteryPlayMarketMeta(s.market).titleKey)}</b><br/>
            {new Date(s.purchasedAt).toLocaleString(en ? "en-GB" : "th-TH", { timeZone: "Asia/Bangkok" })}</span>
          <span>{en ? s.status : ({ submitted:"รอผลออก", lost:"ไม่ถูกรางวัล", won:"ถูกรางวัล", void:"ยกเลิก" })[s.status]}</span>
        </button>)}
        {!previous?.length && <p className="p-4 text-center">{history.error ? en ? "Could not load slips" : "โหลดโพยไม่สำเร็จ" :
          previous ? en ? "No slips" : "ไม่พบโพย" : "…"}</p>}
      </> : <>
        <input aria-label={en ? "Set name" : "ชื่อเลขชุด"} placeholder={en ? "Set name" : "ชื่อเลขชุด"}
          maxLength={80} value={name} onChange={e => rename(e.target.value)}/>
        {creating && <ClassicPicker types={types} rows={draft} change={change} disabled={false}/>}
        <div className={creating ? "cb-actions" : "grid"}>
          {creating && <button onClick={cancel}>{en ? "Cancel" : "ยกเลิก"}</button>}
          <button className="cosmic-cta-primary" disabled={!name.trim() || !source.length || duplicate} onClick={async () => {
            const lines = source.map(({ typeKey, number }) => ({ typeKey, number }));
            await saved.update(all => [{ name: name.trim(), lines }, ...all]);
            cancel();
          }}>{duplicate ? en ? "Name in use" : "ชื่อเลขชุดซ้ำ" : en ? "Save slip" : "บันทึกโพย"}</button>
        </div>
      </>}
    </div>
  </div>, document.body);
}
