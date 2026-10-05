"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  closing?: boolean;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant, durationMs?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_STYLES: Record<
  ToastVariant,
  { box: string; icon: React.ReactNode }
> = {
  success: {
    box: "bg-emerald-950/95 border-emerald-500/40 text-emerald-100",
    icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden />,
  },
  error: {
    box: "bg-red-950/95 border-red-500/40 text-red-100",
    icon: <AlertCircle className="h-5 w-5 shrink-0 text-red-400" aria-hidden />,
  },
  info: {
    box: "bg-purple-950/95 border-purple-500/40 text-purple-100",
    icon: <Info className="h-5 w-5 shrink-0 text-purple-300" aria-hidden />,
  },
};

function ToastHost({ items, onDismiss }: { items: ToastItem[]; onDismiss: (id: string) => void }) {
  if (items.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-[250] flex flex-col items-center gap-2 px-4"
      aria-live="polite"
      aria-relevant="additions"
    >
      {items.map((toast) => {
        const style = VARIANT_STYLES[toast.variant];
        return (
          <div
            key={toast.id}
            role="alert"
            data-presence={toast.closing ? "closed" : "open"}
            className={`m-toast pointer-events-auto flex w-full max-w-md items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-[0_16px_40px_rgba(0,0,0,0.55)] ${style.box}`}
          >
            {style.icon}
            <p className="min-w-0 flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="shrink-0 rounded-full px-1 text-xs opacity-70 hover:opacity-100 cursor-pointer border-0 bg-transparent"
              aria-label="ปิด"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: string) => {
    const t = timersRef.current.get(id);
    if (t) clearTimeout(t);
    timersRef.current.delete(id);
    // เล่น exit animation ก่อนถอด toast ออกจริง
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, closing: true } : x)));
    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, 200);
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "info", durationMs = 4000) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setItems((prev) => [...prev.slice(-2), { id, message, variant }]);
      const timer = setTimeout(() => dismiss(id), durationMs);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastHost items={items} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast ต้องใช้ภายใน ToastProvider");
  }
  return ctx;
}

/** ใช้ใน component ที่อาจอยู่นอก ToastProvider (เช่น legacy modal) — no-op ถ้าไม่มี provider */
export function useToastOptional(): ToastContextValue {
  const ctx = useContext(ToastContext);
  const noop = useCallback(() => {}, []);
  return ctx ?? { showToast: noop };
}
