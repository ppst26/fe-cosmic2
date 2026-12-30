"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n/navigation";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";
import { RemoveRow } from "./ClassicPicker";
import { money, type Choice, type Row } from "./classicDraft";

interface Props {
  types: Choice[];
  rows: Row[];
  change: (rows: Row[]) => void;
  back: () => void;
  submit: () => void;
  busy: boolean;
  closed: boolean;
  min: number;
  max?: number;
}

export function ClassicPrice({ types, rows, change, back, submit, busy, closed, min, max }: Props) {
  const en = useLocale() === "en";
  const balance = useMemberWallet().data?.amount;
  const total = rows.reduce((s,r) => s + r.amount, 0);
  const [uniform, setUniform] = useState("");
  const limit = (type: Choice) => max ?? (type.digits === 3 ? 20000 : 50000);
  const invalid = (r: Row, type: Choice) => !Number.isSafeInteger(r.amount) || r.amount < min || r.amount > limit(type);
  const preview = types.some(t => t.options && rows.some(r => r.typeKey === t.id));
  const ready = !preview && !busy && !closed && rows.length > 0 && balance !== undefined && total <= balance &&
    types.every(t => !rows.some(r => r.typeKey === t.id && invalid(r,t)));
  return <>
    <div className="flex min-h-0 flex-col gap-2 overflow-y-auto">
      {types.map(t => {
        const lines = rows.filter(r => r.typeKey === t.id);
        if (!lines.length) return null;
        return <section key={t.id} className="cb-panel p-3">
          <h2 className="text-xl font-bold">{t.label}</h2>
          <div className="mb-2 text-xs text-[var(--text-secondary)]">
            ({en ? "Min" : "ขั้นต่ำ"} {money(min)} {en ? "Max" : "สูงสุด"} {money(limit(t))})
          </div>
          <div className="cb-prices text-xs"><span/><span>{en ? "Stake" : "ราคา"}</span>
            <span>{en ? "Rate" : "บาทละ"}</span><span>{en ? "To win" : "เรตชนะ"}</span></div>
          {lines.map(row => <div key={row.number} className="cb-prices cb-price-row mt-1.5">
            <b className="rounded-lg bg-[var(--member-control)] py-2">{row.number}</b>
            <input type="number" inputMode="numeric" min={min} max={limit(t)} placeholder="0" disabled={busy}
              aria-label={(en ? "Stake " : "ราคา ") + row.number} aria-invalid={!!row.amount && invalid(row,t)}
              value={row.amount || ""} onChange={e => change(rows.map(r => r === row ? {...r, amount: Number(e.target.value)} : r))}/>
            <span>x {t.rate}</span><b className="wrap-anywhere text-[var(--member-success)]">{money(row.amount * t.rate)}</b>
            <RemoveRow row={row} disabled={busy} remove={() => rows.length === 1 ? (change([]), back()) : change(rows.filter(r => r !== row))}/>
          </div>)}
        </section>;
      })}
    </div>
    <div className="space-y-2">
      <div className="cb-panel grid grid-cols-[1fr_auto] items-center gap-3 p-3 text-sm">
        <label>{en ? "Same stake for all" : "ราคาเท่ากันทั้งหมด"}
          <input type="number" min={min} inputMode="numeric" value={uniform} disabled={busy} placeholder="0"
            onChange={e => {
              setUniform(e.target.value);
              if (e.target.value) change(rows.map(row => ({...row, amount: Number(e.target.value)})));
            }}/>
        </label>
        <dl className="grid grid-cols-[auto_auto] gap-x-2 text-right tabular-nums">
          <dt>{en ? "Credit" : "เครดิตของคุณ"} :</dt><dd>{balance == null ? "–" : money(balance)}</dd>
          <dt>{en ? "Stake" : "ยอดเดิมพัน"} :</dt><dd>{money(total)}</dd>
          <dt>{en ? "Remaining" : "คงเหลือ"} :</dt><dd className={balance != null && total > balance ? "cb-red" : ""}>{balance == null ? "–" : money(balance-total)}</dd>
        </dl>
      </div>
      {preview && <p role="alert" className="text-sm">{en ? "High/low and even/odd are preview only" : "สูง/ต่ำ และคู่/คี่ รองรับเฉพาะการจำลองราคา"}</p>}
      <div className="cb-actions">
        <button disabled={busy} onClick={back}>{en ? "Back" : "ย้อนกลับ"}</button>
        <button className="cosmic-cta-primary" disabled={!ready} onClick={submit}>{en ? "Confirm bet" : "ยืนยันการส่งโพย"}</button>
      </div>
    </div>
  </>;
}
