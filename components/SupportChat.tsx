"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Send, X } from "lucide-react";
import { useLocale } from "@/lib/i18n/navigation";
import { useSupportChat } from "@/app/hooks/api/supportChat";

export function SupportChat({ close }: { close: () => void }) {
  const en = useLocale() === "en";
  const { data, error, isLoading, send } = useSupportChat();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>();
  const viewer = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = panel.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [data]);

  async function submit(file?: File) {
    if (busy || (!file && !text.trim())) return;
    setFailed(false);
    if (file && (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024)) {
      setFailed(true);
      return;
    }
    setBusy(true);
    try {
      await send(file ? "" : text.trim(), file);
      if (!file) setText("");
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  const title = "Live Chat";
  const date = (time: number) => new Date(time).toLocaleDateString(en ? "en" : "th", { dateStyle: "medium" });
  return (
    <dialog ref={panel} aria-label={title} onCancel={close}
      onClick={event => { if (event.target === panel.current) close(); }}
      className="fixed inset-auto right-0.5 top-0.5 m-0 h-[calc(100dvh-4px)] max-h-none w-[calc(100%-4px)] max-w-none rounded-[var(--radius-panel)] md:w-[400px] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-float)] backdrop:bg-[var(--dialog-overlay-bg)]">
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-3 p-4">
          <div><strong>{title}</strong><p className="text-xs text-[var(--text-secondary)]">{en ? "Customer service with AI" : "บริการลูกค้า พร้อมระบบ Ai"}</p></div>
          <button aria-label={en ? "Close" : "ปิด"} onClick={close}><X /></button>
        </header>
        <p className="px-4 pb-2 text-xs text-[var(--text-muted)]">{en ? "Preview only · Messages stay on this device" : "แชทจำลอง · ข้อความอยู่ในเครื่องนี้เท่านั้น"}</p>
        <div role="log" ref={list} className="flex-1 space-y-2 overflow-y-auto bg-[var(--bg-app)] p-4 text-sm">
          {isLoading && "…"}
          {data?.map((message, i) => (
            <div key={message.time}>
              {(!i || date(data[i-1].time) !== date(message.time)) && <p className="my-3 text-center text-xs text-[var(--text-muted)]">{date(message.time)}</p>}
              <div className={message.incoming ? "mr-auto w-fit rounded-xl bg-[var(--bg-surface)] p-3" : "ml-auto w-fit max-w-[85%] rounded-xl bg-[var(--surface-purple)] p-3"}>
                {message.image && (
                  <button type="button" aria-label={en ? "View image" : "ดูรูปภาพ"} onClick={() => {
                    setPreview(message.image);
                    viewer.current?.showModal();
                  }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={en ? "Attachment" : "รูปภาพ"} src={message.image} onLoad={() => { if (list.current) list.current.scrollTop = list.current.scrollHeight; }} />
                  </button>
                )}
                <p className="whitespace-pre-wrap break-words">{message.text}</p>
                <small className="block text-right text-[var(--text-muted)]">{new Date(message.time).toLocaleTimeString(en ? "en" : "th", { timeStyle: "short" })}</small>
              </div>
            </div>
          ))}
        </div>
        {(error || failed) && <p role="alert" className="p-2 text-sm text-[var(--warning)]">{en ? "Unable to send. Images must be under 5 MB." : "ส่งไม่สำเร็จ รูปภาพต้องไม่เกิน 5 MB"}</p>}
        <form className="flex items-center gap-3 p-3" onSubmit={event => { event.preventDefault(); void submit(); }}>
          <input hidden ref={fileInput} type="file" accept="image/*" onChange={event => {
            const file = event.target.files?.[0];
            if (file) void submit(file);
            event.target.value = "";
          }} />
          <button type="button" disabled={busy} aria-label={en ? "Send image" : "ส่งรูปภาพ"} onClick={() => fileInput.current?.click()}><ImagePlus /></button>
          <input disabled={busy} value={text} onChange={e => setText(e.target.value)} placeholder={en ? "Type a message…" : "พิมพ์ข้อความ..."} aria-label={en ? "Message" : "ข้อความ"} className="min-w-0 flex-1 rounded-[var(--radius-control)] bg-[var(--bg-input)] p-3" />
          <button aria-label={en ? "Send message" : "ส่งข้อความ"} disabled={busy || !text.trim()} className="text-[var(--accent-primary)] disabled:text-[var(--text-disabled)]"><Send /></button>
        </form>
      </div>
      <dialog ref={viewer} aria-label={en ? "Chat image" : "รูปภาพในแชท"} onClose={() => setPreview(undefined)}
        onCancel={e => e.stopPropagation()} onClick={e => { if (e.target === viewer.current) viewer.current?.close(); }}
        className="m-auto max-w-[90vw] rounded-[var(--radius-panel)] bg-[var(--bg-surface)] text-[var(--text-primary)] backdrop:bg-[var(--dialog-overlay-bg)]">
        <button type="button" aria-label={en ? "Close" : "ปิด"} className="absolute top-2 right-2 rounded-full bg-[var(--bg-surface)] p-2" onClick={() => viewer.current?.close()}><X/></button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview && <img className="max-h-[80dvh] object-contain" src={preview} alt={en ? "Attachment" : "รูปภาพ"}/>}
      </dialog>
    </dialog>
  );
}
