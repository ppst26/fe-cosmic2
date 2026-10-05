"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import { X, Ticket, Sparkles, CheckCircle2, AlertCircle, Copy } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CouponModal({ isOpen, onClose }: CouponModalProps) {
  const { user } = useAuth();
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [rewardAmount, setRewardAmount] = useState<number | null>(null);

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  // Mock valid coupon codes
  const validCoupons: Record<string, number> = {
    FREE100: 100,
    VIP888: 888,
    LUCKY50: 50,
    BONUS20: 20,
    XGAMBET: 200,
  };

  const handleRedeem = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) return;

    setStatus("loading");
    setMessage("");

    setTimeout(() => {
      if (validCoupons[cleanCode]) {
        const reward = validCoupons[cleanCode];
        setRewardAmount(reward);
        setStatus("success");
        setMessage(`ยินดีด้วย! คุณได้รับเครดิตฟรี ฿${reward} เข้าสู่กระเป๋าเรียบร้อยแล้ว`);
      } else {
        setStatus("error");
        setMessage("รหัสคูปองไม่ถูกต้อง หรือหมดอายุการใช้งานแล้ว");
      }
    }, 700);
  };

  const handleQuickPaste = (sampleCode: string) => {
    setCode(sampleCode);
    setStatus("idle");
    setMessage("");
  };

  const handleReset = () => {
    setCode("");
    setStatus("idle");
    setMessage("");
    setRewardAmount(null);
  };

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-[120] flex items-center justify-center p-4 select-none animate-fade-in">
      {/* 1. Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-[3px] transition-opacity"
        onClick={() => {
          handleReset();
          onClose();
        }}
        aria-hidden="true"
      />

      {/* 2. Modal Card (Black-Purple Theme) */}
      <div className="m-dialog-panel relative z-10 w-full max-w-[380px] rounded-[24px] bg-[#161616] border-0 p-5 sm:p-6 shadow-[-4px_20px_50px_rgba(0,0,0,0.85)] text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-400 text-[#26262a] flex items-center justify-center">
              <Ticket className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-black text-white tracking-wide">คูปอง</h2>
          </div>

          <button
            type="button"
            onClick={() => {
              handleReset();
              onClose();
            }}
            aria-label="ปิด"
            className="w-8 h-8 rounded-full bg-[#1e1e1e] hover:bg-[#282828] text-zinc-400 hover:text-white flex items-center justify-center transition-colors border-0 cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Success View */}
        {status === "success" ? (
          <div className="py-4 text-center space-y-3.5 animate-scale-up">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <p className="text-base font-extrabold text-white">รับรางวัลสำเร็จ!</p>
              <div className="my-2 p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
                <span className="text-xs text-zinc-400">ยอดที่ได้รับ:</span>
                <p className="text-2xl font-black font-mono text-emerald-400 mt-0.5">
                  +฿{rewardAmount}
                </p>
              </div>
              <p className="text-xs text-zinc-300 font-medium px-2">{message}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                handleReset();
                onClose();
              }}
              className="w-full h-11 rounded-xl button-dark-purple font-extrabold text-sm cursor-pointer border-0 active:scale-95 transition-transform mt-2"
            >
              เสร็จสิ้น
            </button>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleRedeem} className="space-y-4">
            {/* Input Box */}
            <div className="space-y-1.5">
              <label htmlFor="coupon-input" className="text-xs font-bold text-zinc-300">
                รหัสคูปอง
              </label>
              <div className="relative">
                <input
                  id="coupon-input"
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.toUpperCase());
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="กรอกรหัสคูปองที่นี่"
                  autoFocus
                  className="w-full h-12 rounded-xl bg-[#0d0d0d] border-0 px-4 text-[15px] font-bold text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 uppercase font-mono tracking-wider transition-all"
                />
                {code && (
                  <button
                    type="button"
                    onClick={() => setCode("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white p-1 text-xs border-0 bg-transparent cursor-pointer"
                  >
                    ล้าง
                  </button>
                )}
              </div>
            </div>

            {/* Error Message */}
            {status === "error" && (
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {/* Sample Recommended Codes */}
            <div className="space-y-1.5 pt-0.5">
              <span className="text-[11px] font-bold text-zinc-400">โค้ดแนะนำ:</span>
              <div className="flex flex-wrap gap-1.5">
                {["FREE100", "VIP888", "LUCKY50"].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => handleQuickPaste(sample)}
                    className="px-2.5 py-1 rounded-lg bg-[#1e1e1e] hover:bg-[#282828] text-purple-300 font-mono text-[11px] font-bold border-0 cursor-pointer transition-all active:scale-95"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!code.trim() || status === "loading"}
                className={`w-full h-12 rounded-xl font-extrabold text-[15px] cursor-pointer border-0 flex items-center justify-center transition-all ${
                  !code.trim() || status === "loading"
                    ? "bg-[#262626] text-zinc-500 cursor-not-allowed"
                    : "button-dark-purple active:scale-98"
                }`}
              >
                {status === "loading" ? "กำลังตรวจสอบ..." : "ยืนยัน"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
