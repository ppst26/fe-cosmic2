"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDownToLine, ArrowUpFromLine, ChevronLeft, ChevronRight, CircleAlert, Headset, History, ReceiptText, ShieldCheck, X } from "lucide-react";
import { useProfile } from "@/app/hooks/api/account";
import { filterTransactionsByDateRange } from "@/lib/domain/transactions";
import { useTransactions } from "@/app/hooks/api/transactions";
import { useMemberHistory } from "@/app/hooks/api/memberHistory";
import { useMemberDialog } from "@/app/hooks/useMemberDialog";
import { useDepositMethods } from "@/app/hooks/api/money";
import { ResourceGate } from "@/app/components/ui/ResourceGate";
import { useLocale } from "@/lib/i18n/navigation";
import { getDefaultTransactionDateRange } from "@/app/lib/transactionDateUtils";
import { usePendingTransaction } from "@/context/PendingTransactionContext";
import { useT } from "@/lib/i18n/I18nProvider";
import { formatDepositTransferAmount as money } from "@/lib/format";
import { maskedAccount } from "@/lib/cashierLimits";
import { BankLogo } from "./BankDepositDialog";
import { cn } from "@/lib/utils";

const Chat = dynamic(() => import("./SupportChat").then(m => m.SupportChat));
type Kind = "deposit" | "withdraw";
type Tab = Kind | "history";
const round = "grid size-9 place-items-center rounded-full bg-[var(--cash-control)]";
const surface = "dialog-surface rounded-[var(--radius-panel)]";
const action = "button-dark-purple m-press h-11 w-full rounded-full text-sm font-semibold disabled:opacity-50";
const tabs = "grid shrink-0 gap-1 rounded-full bg-[var(--cash-track)] p-1";
const tab = "flex h-10 items-center justify-center gap-1.5 rounded-full text-sm font-semibold text-[var(--text-secondary)] transition-colors";

function CashierHistory({kind, select}: {kind: Kind; select: (kind: Kind) => void}) {
  const en = useLocale() === "en";
  const t = useT("transactions");
  const [range] = useState(getDefaultTransactionDateRange);
  const resource = useTransactions(kind,range.from,range.to);
  const {cashierRows} = useMemberHistory();
  const receipts = usePendingTransaction();
  const date = new Intl.DateTimeFormat(en ? "en-GB" : "th-TH", {day:"2-digit",month:"2-digit",year:"numeric",timeZone:"Asia/Bangkok"});
  const time = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Bangkok"});
  const grid = "grid grid-cols-[1.4fr_1fr_1fr] items-center gap-1 px-3 text-right";
  return <>
    <div className={tabs+" grid-cols-2"} role="tablist" aria-label={en ? "History" : "ประวัติ"}>
      {(["deposit","withdraw"] as const).map(id=><button key={id} role="tab" className={tab} aria-selected={kind===id} onClick={()=>select(id)}>
        {id==="deposit" ? <ArrowDownToLine size={16}/> : <ArrowUpFromLine size={16}/>}
        {id==="deposit" ? en ? "Deposit history":"ประวัติการฝากเงิน" : en ? "Withdrawal history":"ประวัติการถอนเงิน"}
      </button>)}
    </div>
    <div className={grid+" py-1 text-xs text-[var(--text-secondary)]"}>
      <span className="text-left">{en?"Channel / time":"ช่องทาง / วันเวลา"}</span><span>{en?"Amount":"จำนวน"}</span><span>{en?"Status":"สถานะ"}</span>
    </div>
    <ResourceGate resource={resource}>{items=>{
      const rows=[...filterTransactionsByDateRange(cashierRows,range.from,range.to).filter(row=>row.kind===kind), ...items].sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt));
      if(!rows.length) return <p className="py-12 text-center text-sm">{t("empty")}</p>;
      return <div className="min-h-0 overflow-y-auto overscroll-contain">
        {rows.map((row,i)=>{
          const when=new Date(row.createdAt);
          const day=date.format(when);
          const status=<span data-status={row.status} className={cn("cash-status inline-block rounded-full px-2 py-1 text-xs",row.status==="completed"?"bg-[var(--success)]/10 text-[var(--success)]":row.status==="pending"?"text-[var(--warning)]":"bg-[var(--destructive)]/10 text-[var(--destructive)]")}>{t(`status.${row.status}`)}</span>;
          return <div key={row.id}>
            {(!i || day!==date.format(new Date(rows[i-1].createdAt))) && <h4 className="dialog-date my-1 rounded-[var(--radius-control)] px-3 py-2 text-sm">{day}</h4>}
            <div className={grid+" dialog-row mb-1 min-h-12 rounded-[var(--radius-control)] text-sm font-semibold"}>
              <div className="flex flex-wrap items-center gap-x-2 text-left"><span>{row.channel==="SLIP" ? en?"Bank":"ธนาคาร" : row.channel || "REQUEST"}</span><span className="text-xs text-[var(--text-secondary)]">{time.format(when)}</span></div>
              <span className="tabular-nums">฿ {money(row.amount)}</span>
              {row.status==="pending" && row.reference.startsWith("MOCK-") ? <button className="text-right" onClick={()=> (kind==="deposit"?receipts.showPendingDeposit:receipts.showPendingWithdraw)(row.amount,row)}>{status}</button> : <div>{status}</div>}
            </div>
          </div>;
        })}
      </div>;
    }}</ResourceGate>
  </>;
}

interface Props {
  active: Tab;
  select: (id: Tab) => void;
  historyKind: Kind;
  setHistory: (id: Kind) => void;
  bank: boolean;
  setBank: (selected: boolean) => void;
  amount: string;
  change: (amount: string) => void;
  all: () => void;
  valid: boolean;
  balance?: number;
  next: () => void;
  close: () => void;
  suspended: boolean;
  error: string | null;
}

export function MemberCashier({active,select,historyKind,setHistory,bank,setBank,amount,change,all,valid,balance,next,close,suspended,error}: Props) {
  const methods=useDepositMethods();
  const profile=useProfile();
  const en=useLocale()==="en";
  const [chat,setChat]=useState(false);
  const panel=useMemberDialog(!chat && !suspended, close);
  const title=bank ? en?"Bank":"ธนาคาร" : en?"Cashier":"แคชเชียร์";
  const label=bank ? en?"Amount":"จำนวน" : en?"Withdrawal amount":"จำนวนเงินที่ต้องการถอน";
  const history=active==="history";
  return <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/80 sm:items-center sm:p-4">
    <div ref={panel} role="dialog" aria-modal="true" aria-label={title} className={cn("m-dialog-panel cashier-panel m-sheet-up flex max-h-[90dvh] w-full max-w-[760px] flex-col gap-3 overflow-y-auto overscroll-contain rounded-t-[var(--radius-panel)] px-4 pb-6 pt-3 sm:rounded-[var(--radius-panel)] sm:p-7",history && "h-[90dvh] sm:max-h-[760px]")}>
      <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-[var(--text-secondary)] opacity-40 sm:hidden"/>
      <header className="mb-1 flex items-center gap-3">
        {bank ? <button className={round} aria-label={en?"Back":"ย้อนกลับ"} onClick={()=>setBank(false)}><ChevronLeft size={18}/></button> : <Image width={40} height={40} src="/assets/deposit/Wallet2.avif" alt=""/>}
        <div><h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{en?"Balance":"คงเหลือ"} <strong className="ml-1 text-base text-[var(--text-primary)]">฿ {balance==null?"—":money(balance)}</strong></p></div>
        <button className={round+" ml-auto self-start"} aria-label={en?"Close cashier":"ปิดแคชเชียร์"} onClick={close}><X size={17}/></button>
      </header>
      {!bank && <div role="tablist" aria-label={title} className={tabs+" grid-cols-3"}>
        {(["deposit","withdraw","history"] as const).map((id,i)=>{
          const Icon=[ArrowDownToLine,ArrowUpFromLine,History][i];
          return <button key={id} role="tab" aria-selected={active===id} className={tab} onClick={()=>select(id)}><Icon size={16}/>{(en?["Deposit","Withdraw","History"]:["ฝากเงิน","ถอนเงิน","ประวัติ"])[i]}</button>;
        })}
      </div>}
      {history ? <CashierHistory kind={historyKind} select={setHistory}/> : !bank && active==="deposit" ? <>
        <ResourceGate resource={methods}>{list=><div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-3">
          {list.filter(m=>m.id!=="gateway").map(m=>{
            const isBank=m.id==="bank";
            const name=isBank ? en?"Bank":"ธนาคาร" : "TrueMoney";
            const desc=isBank ? en?"Transfer and attach a slip for automatic credit":"โอนเงิน แนบสลิป ยอดเข้าอัตโนมัติ" : en?"TrueMoney accounts only":"ใช้ได้กับบัญชี TrueMoney เท่านั้น";
            return <button key={m.id} disabled={!isBank} aria-label={name+" "+desc} onClick={()=>setBank(true)} className={surface+" relative flex min-h-[82px] items-center gap-3 p-4 text-left disabled:opacity-75 sm:min-h-[90px]"}>
              {isBank && <span className="absolute -top-3 left-4 primary-badge rounded-full px-3 py-1 text-xs font-semibold">{en?"Recommended":"แนะนำ"}</span>}
              <Image width={48} height={48} className="rounded-full" alt="" src={isBank?"/assets/deposit/bank.avif":"/assets/deposit/trueWallet.avif"}/>
              <span><strong className="block">{name}</strong><span className="text-sm text-[var(--text-secondary)]">{desc}</span></span><ChevronRight className="ml-auto shrink-0" size={18}/>
            </button>;
          })}
        </div>}</ResourceGate>
        <div className="mt-5 flex items-center justify-between"><div><strong>{en?"Secure account":"บัญชีปลอดภัย"}</strong><p className="mt-1 text-sm text-[var(--text-secondary)]">{en?"100% secure • Instant credit":"ปลอดภัย 100% • เงินเข้าทันที"}</p></div><span className={round+" size-12"}><ShieldCheck size={22}/></span></div>
      </> : <>
        <ResourceGate resource={profile}>{user=><div className={cn(surface,"flex items-center gap-2 px-3 text-sm",bank?"mb-3 min-h-12":"min-h-[72px]")}>
          {bank && <><CircleAlert size={18} className="text-[var(--destructive)]"/><span>{en?"Transfer only from":"โอนจากบัญชี"}</span></>}
          <BankLogo code={user.bankId.toUpperCase()} label={user.bankLabel} size={bank?20:40}/>
          <div><strong className={bank?"text-[var(--destructive)]":""}>{!bank && user.bankLabel+" "}{maskedAccount(user.bankAccountNumber)}</strong>
            {!bank && <p className="text-xs text-[var(--text-secondary)]">{en?"Withdraw to your registered account only":"ถอนเข้าบัญชีที่ลงทะเบียนไว้เท่านั้น"}</p>}</div>
          {bank && !en && "เท่านั้น"}
        </div>}</ResourceGate>
        <div className="flex flex-wrap items-center justify-between gap-1"><label htmlFor="cashier-value" className="font-semibold">{label}</label>{bank && <span className="text-sm text-[var(--text-secondary)]">{en?"Deposit":"ฝากได้"} ฿ 100.00 – ฿ 1,000,000.00</span>}</div>
        <div className={cn(surface,"flex shrink-0 items-center gap-3 px-4 font-semibold focus-within:ring-2 focus-within:ring-[var(--focus-ring)]",bank?"h-12":"h-14")}>
          {!bank && "THB"}
          <input id="cashier-value" inputMode="numeric" placeholder="0.00" className="min-w-0 flex-1 bg-transparent text-right text-2xl tabular-nums outline-none" value={amount} onChange={e=>change(e.target.value)}/>
          {bank ? "THB" : <button className="-mr-2 rounded-full bg-[var(--cash-control)] px-3 py-2 text-sm text-[var(--accent-primary)]" onClick={all}>{en?"All":"ทั้งหมด"}</button>}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[100,300,500,1000,5000,10000].map(value=><button key={value} onClick={()=>change(String(value))} aria-pressed={Number(amount)===value} className="h-11 rounded-[var(--radius-control)] bg-[var(--cash-control)] font-semibold transition-colors">{value.toLocaleString("en-US")}</button>)}
        </div>
        {error && <p role="alert" className="text-sm text-[var(--warning)]">{error}</p>}
        {bank ? <>
          <button className={action+" mx-auto max-w-[51%]"} disabled={!valid || !profile.data} onClick={next}>{en?"Next":"ต่อไป"}</button>
          <button className="mx-auto flex items-center gap-1 text-sm" onClick={()=>setChat(true)}><Headset size={16}/>{en?"Customer service":"ฝ่ายบริการลูกค้า"}</button>
        </> : <div className="grid grid-cols-2 items-center gap-2 pt-2">
          <button className="flex items-center gap-1.5 text-left text-sm font-semibold" onClick={()=>{select("history");setHistory("withdraw");}}><ReceiptText size={18}/>{en?"Withdrawal history":"ประวัติการถอนเงิน"}</button>
          <button className={action} disabled={!valid || !profile.data} onClick={next}>{en?"Request withdrawal":"แจ้งถอนเงิน"}</button>
        </div>}
      </>}
    </div>
    {chat && <Chat close={()=>setChat(false)}/>}
  </div>;
}
