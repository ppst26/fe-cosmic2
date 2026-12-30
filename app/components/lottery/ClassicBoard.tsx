"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, MessageCircle } from "lucide-react";
import Link, { usePathname, useLocale } from "@/lib/i18n/navigation";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { lotteryRulesHref } from "@/lib/lottery/rules";
import { ClassicPicker } from "./ClassicPicker";
import { ClassicPull } from "./ClassicPull";
import { ClassicPrice } from "./ClassicPrice";
import { LotteryMarketIcon } from "./LotteryMarketIcon";
import { combine, type Choice, type Row } from "./classicDraft";
import "./classic-board.css";

interface Props {
  marketSlug: string;
  title: string;
  backHref: string;
  types: Choice[];
  closeAt: string;
  min?: number;
  max?: number;
  busy: boolean;
  onSubmit: (rows: Row[]) => Promise<boolean>;
  onStepChange: (step: "price" | "pick") => void;
}

export function ClassicBoard({ marketSlug, title, backHref, types, closeAt, min=1, max, busy, onSubmit, onStepChange }: Props) {
  const { user } = useAuth();
  const en = useLocale() === "en";
  const path = usePathname();
  const [rows, change] = useState<Row[]>([]);
  const [pull, open] = useState(false);
  const [notice, notify] = useState("");
  const [closed, setClosed] = useState(false);
  const [submitTransition, setSubmitTransition] = useState(false);
  const submitLocked = useRef(false);
  const price = path.endsWith("/price") && !!rows.length;
  useEffect(() => {
    function tick() { setClosed(Date.now() >= Date.parse(closeAt)); }
    tick();
    const timer = setInterval(tick,1000);
    return () => clearInterval(timer);
  }, [closeAt]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => notify(""), 2800);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    if (submitTransition) return;
    onStepChange(price ? "price" : "pick");
    if (!price && location.pathname.endsWith("/price")) {
      history.replaceState(null, "", location.pathname.slice(0,-6) + location.search);
    }
  }, [price, path, onStepChange, submitTransition]);
  function back() {
    if (history.state?.classicPrice) history.back();
    else history.replaceState(null, "", location.pathname.replace(/\/price$/, "") + location.search);
  }
  const choices = [...types];
  if (marketSlug !== "thai-government") {
    for (const kind of ["range","parity"]) {
      for (const side of ["top","bottom"]) {
        const options = kind === "range" ? ["สูง","ต่ำ"] : ["คู่","คี่"];
        const label = en ? (kind === "range" ? "High/Low" : "Even/Odd") + " " + side :
          options.join("/") + (side === "top" ? " บน" : " ล่าง");
        choices.push({ id: kind + "_" + side, digits: 0, label, rate: 1.9, options });
      }
    }
  }
  return <div className="classic-board cb-main">
    <header className="cb-panel relative flex items-center justify-center px-2">
      {!price && <Link href={marketSlug.startsWith("yiki-") || marketSlug==="thai-government" ? backHref : "/lottery"} className="absolute left-2 flex items-center text-sm" aria-label={en ? "Back" : "ย้อนกลับ"}><ChevronLeft/><span className="hidden sm:inline">{en ? "Back" : "ย้อนกลับ"}</span></Link>}
      <h1 className="flex max-w-[72%] items-center gap-2 font-bold">
        <LotteryMarketIcon marketSlug={marketSlug} size="sm" className="size-6!"/><span className="truncate">{title}</span>
      </h1>
      {!price && <Link href={lotteryRulesHref(marketSlug)} className="absolute right-2 text-sm underline">{en ? "Rules" : "กติกา"}</Link>}
      {price && <button type="button" className="cb-price-chat absolute right-1 grid size-8 place-items-center md:hidden"
        aria-label={en ? "Open chat" : "เปิดแชท"} onClick={() => window.dispatchEvent(new Event("member-support"))}>
        <MessageCircle size={18} aria-hidden="true" />
      </button>}
    </header>
    {price ? <ClassicPrice types={choices} rows={rows} change={change} back={back} busy={busy || submitTransition} closed={closed} min={min} max={max}
      submit={async () => {
        if (busy || submitLocked.current || Date.now() >= Date.parse(closeAt)) return;
        submitLocked.current = true;
        setSubmitTransition(true);
        let accepted = false;
        try {
          accepted = await onSubmit(rows);
        } finally {
          // The submit hook navigates to the receipt. Replacing history here cancels that navigation.
          if (!accepted) {
            submitLocked.current = false;
            setSubmitTransition(false);
          }
        }
      }}/> : <>
      <ClassicPicker types={choices} rows={rows} change={change} disabled={closed}/>
      <div className="cb-actions">
        <button disabled={closed || !user} onClick={() => open(true)}>{en ? "Import slip" : "ดึงโพย"}</button>
        <button className="cosmic-cta-primary" disabled={closed || !rows.length}
          onClick={() => history.pushState({ classicPrice: true }, "", location.pathname + "/price" + location.search)}>
          {en ? "Set prices" : "ระบุราคา"}
        </button>
      </div>
    </>}
    {(notice || closed) && <p role="status" className="absolute bottom-14 left-1/2 w-max max-w-full -translate-x-1/2 rounded-xl bg-[var(--surface-4)] p-3">
      {closed ? en ? "Closed" : "ปิดรับแทงแล้ว" : notice}</p>}
    {pull && user && <ClassicPull owner={String(user.id)} rows={rows} types={choices} close={() => open(false)} load={lines => {
      const next = combine(rows, lines, choices);
      const added = next.length - rows.length;
      const skipped = lines.length - added;
      change(next);
      open(false);
      notify(en ? "Added " + added + " · Skipped " + skipped : "เพิ่ม " + added + " รายการ · ข้าม " + skipped + " รายการ");
    }}/>}
  </div>;
}
