"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { useLocale } from "@/lib/i18n/navigation";
import { LotteryNumberGrid } from "./LotteryNumberGrid";
import { uniquePermutations } from "./lotteryUtils";
import { combine, keyOf, shortcuts, winNumbers, type Choice, type Row } from "./classicDraft";

type Props = { types: Choice[]; rows: Row[]; change: (rows: Row[]) => void; disabled: boolean };
export function ClassicPicker({ types, rows, change, disabled }: Props) {
  const en = useLocale() === "en";
  const [mode, setMode] = useState(0);
  const [selected, setSelected] = useState(types[0].id);
  const [input, setInput] = useState("");
  const [reverse, setReverse] = useState(false);
  const [doubles, setDoubles] = useState(false);
  const [clear, setClear] = useState(false);
  const [shortcut, setShortcut] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!clear) return;
    const timer = setTimeout(() => setClear(false), 3000);
    return () => clearTimeout(timer);
  }, [clear]);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  const win = mode === 2;
  const choices = win ? types.filter(t => !t.options && t.digits >= 2) : types;
  const type = choices.find(t => t.id === selected) ?? choices[0];
  const digits = win ? 7 : type.digits;
  const group = rows.filter(row => row.typeKey === type.id);
  const names = en ? ["19 doors","Even","Odd","High","Low","Triples","Doubles","Front","Back"] :
    ["19 ประตู","เลขคู่","เลขคี่","เลขสูง","เลขต่ำ","เลขตอง","เลขเบิ้ล","รูดหน้า","รูดหลัง"];
  function add(numbers: string[]) {
    if (disabled) return;
    const next = combine(rows, numbers.map(number => ({ typeKey: type.id, number })), types);
    if (next.length === rows.length) setMessage(en ? "Already added" : "มีเลขนี้ในโพยแล้ว");
    change(next);
    setClear(false);
    setInput("");
    setShortcut(null);
  }
  function enter(value: string) {
    const n = value.replace(/\D/g, "").slice(0, digits);
    if (shortcut !== null && n) add(shortcuts(shortcut, n.at(-1)!));
    else if (!win && n.length === digits) add([n]);
    else setInput(win ? [...new Set(n)].join("") : n);
  }
  const last = group.at(-1);
  const canReverse = last && type.digits > 1 && uniquePermutations(last.number).some(n => !group.some(r => r.number === n));
  return <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_6rem] md:grid-cols-[minmax(0,1fr)_11rem] gap-2">
    <fieldset className="cb-panel min-w-0 overflow-y-auto p-2" disabled={disabled}>
      <div className="grid grid-cols-3 gap-1 text-xs">
        {(en ? ["Keypad","Grid","Combine"] : ["กดเลขเอง","เลือกจากแผง","จับวิน"]).map((label,i) =>
          <button key={label} aria-pressed={mode === i} onClick={() => {
            setMode(i); setInput(""); setShortcut(null); setReverse(i === 2);
            if (i === 2 && (type.options || type.digits < 2)) setSelected(types[0].id);
          }}>{label}</button>)}
      </div>
      <div className="my-2 grid grid-cols-2 gap-1.5 md:grid-cols-5">
        {choices.map(t => <button key={t.id} className="relative min-h-12! pt-2 font-bold"
          aria-pressed={type.id === t.id} onClick={() => { setSelected(t.id); setInput(""); setShortcut(null); }}>
          <small className="absolute top-0.5 right-1 text-[10px] leading-none">x{t.rate}</small>{t.label}
        </button>)}
      </div>
      {type.options ? <div className="grid grid-cols-2 gap-2">{type.options.map(n =>
        <button key={n} onClick={() => add([n])}>{n}</button>)}</div> :
      mode === 1 ? <LotteryNumberGrid key={type.id} digits={digits} selectedNumbers={new Set(group.map(r => r.number))}
        disabled={disabled} onToggle={n => group.some(r => r.number === n)
          ? change(rows.filter(r => r.typeKey !== type.id || r.number !== n)) : add([n])}/> :
      <>
        <p className="mb-2 text-center font-bold">{en ? "Enter numbers" : "ช่องใส่เลข"}</p>
        <label className="relative mx-auto flex w-fit max-w-full justify-center gap-1 rounded-lg focus-within:ring">
          {Array.from({ length: digits }, (_,i) => <span key={i} className="grid h-12 w-10 min-w-0 place-items-center rounded-lg bg-[var(--surface-1)] text-xl font-bold">{input[i]}</span>)}
          <input className="absolute inset-0 w-full opacity-0" aria-label={en ? "Enter numbers" : "ใส่เลข"}
            inputMode="numeric" autoComplete="off" value={input} onChange={e => enter(e.target.value)}/>
        </label>
        <p className="my-1 text-center text-[11px] text-[var(--text-secondary)]">
          {shortcut === null ? en ? "Use the keypad or tap to type" : "*กดเลขจากแป้น หรือแตะช่องเพื่อพิมพ์" : names[shortcut] + (en ? " · Choose a digit" : " · เลือกตัวเลข")}
        </p>
        {win ? <>
          <p className="text-sm">{en ? "Options" : "ตัวเลือกเพิ่มเติม"}</p>
          <div className="my-2 grid grid-cols-2 gap-2">
            <button aria-pressed={doubles} onClick={() => setDoubles(!doubles)}>{names[6]}</button>
            <button aria-pressed={reverse} onClick={() => setReverse(!reverse)}>{en ? "Reverse" : "กลับเลข"}</button>
          </div>
        </> : <>
          <div className="grid grid-cols-3 gap-1 text-xs">
            {names.map((n,i) => <button key={n} disabled={digits !== (i === 5 ? 3 : 2)} aria-pressed={shortcut === i}
              onClick={() => {
                if (![0,7,8].includes(i)) add(shortcuts(i,""));
                else if (input) add(shortcuts(i,input));
                else setShortcut(shortcut === i ? null : i);
              }}>{n}</button>)}
          </div>
          <button className="my-1 w-full text-sm" disabled={!canReverse}
            onClick={() => last && add(uniquePermutations(last.number))}>{en ? "Reverse" : "กลับเลข"}</button>
        </>}
        <div className="grid grid-cols-3 gap-1.5 text-xl font-bold">
          {["1","2","3","4","5","6","7","8","9", en ? "Clear" : "เคลียร์","0",en ? "Delete" : "ลบตัวเลข"].map((key,i) =>
            <button key={key} className={key.length > 1 ? "min-h-10! text-xs" : "min-h-10!"}
              onClick={() => {
                if (i === 9) { setInput(""); setShortcut(null); }
                else if (i === 11) setInput(input.slice(0,-1));
                else enter(input + key);
              }}>{key}</button>)}
        </div>
        {win && <button className="mt-2 w-full" disabled={input.length < (doubles ? 1 : type.digits)}
          onClick={() => add(winNumbers(input,type.digits,doubles,reverse))}>{en ? "Combine" : "จับวิน"}</button>}
      </>}
      {message && <div role="status" className="sticky bottom-0 rounded-lg bg-[var(--surface-4)] p-2 text-center text-sm">{message}</div>}
    </fieldset>
    <aside className="cb-panel overflow-y-auto p-1 text-center text-sm">
      <div className="sticky top-0 rounded-lg bg-[var(--surface-1)] p-1">{en ? "Items" : "รายการ"}
        <strong className="block text-xl">{rows.length}</strong>
        {!!rows.length && <button className="cb-red text-xs" disabled={disabled} onClick={() => {
          if (clear) change([]);
          setClear(!clear);
        }}>{clear ? en ? "Confirm" : "ยืนยันลบ" : en ? "Clear all" : "ลบทั้งหมด"}</button>}
      </div>
      {types.map(t => {
        const lines = rows.filter(r => r.typeKey === t.id);
        return lines.length > 0 && <section key={t.id}>
          <h3 className="mt-2 text-xs font-bold">{t.label}</h3>
          {lines.map(row => <div key={row.number} className="cb-slip-row flex items-center justify-between">
            <b>{row.number}</b><RemoveRow row={row} disabled={disabled} remove={() => change(rows.filter(r => r !== row))}/>
          </div>)}
        </section>;
      })}
    </aside>
  </div>;
}

export function RemoveRow({ row, remove, disabled }: { row: Row; remove: () => void; disabled: boolean }) {
  const en = useLocale() === "en";
  return <button className="cb-red grid w-8 place-items-center" disabled={disabled} data-line={keyOf(row)}
    aria-label={(en ? "Remove " : "ลบ ") + row.number} onClick={remove}><Trash2 size={16}/></button>;
}
