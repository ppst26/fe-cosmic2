"use client";

import { usePresence } from "@/lib/usePresence";
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  onSwitchToLogin?: () => void;
  variant?: "login" | "register";
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  onSwitchToLogin,
  variant = "login",
}) => {
  const { login, quickLoginDemo, isLoading } = useAuth();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("pp_legend");
  const [password, setPassword] = useState("123456");
  const [rememberMe, setRememberMe] = useState(true);

  const presence = usePresence(isOpen);
  if (!presence.render) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await login(username, password);
    if (result.success) {
      showToast("เข้าสู่ระบบสำเร็จ", "success");
      onClose();
    } else {
      showToast(result.message, "error");
    }
  };

  const handleQuickDemo = async () => {
    await quickLoginDemo();
    onClose();
  };

  return (
    <div data-presence={presence.state} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="m-dialog-panel relative w-full max-w-[440px] bg-[#161616] border-0 rounded-[24px] sm:rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.85)] p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Center Logo */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#f9c93c] p-[2px] mb-2">
            <div className="w-full h-full bg-[#0b0b0b] rounded-[14px] flex items-center justify-center text-xl font-black text-purple-300">
              XG
            </div>
          </div>
          <h3 className="text-lg font-extrabold text-white tracking-wider">
            XGAMBET
          </h3>
          <p className="text-xs text-zinc-400">เข้าสู่ระบบเพื่อเริ่มเล่นเกม</p>
        </div>

        {/* One-Click Quick Demo Login Button for Testing */}
        <div className="mb-4 p-3.5 rounded-2xl bg-[#0e0e0e] border-0 text-center">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold text-purple-300 flex items-center gap-1">
              <span>⚡</span> ทดสอบดู UI หลังเข้าสู่ระบบ
            </span>
            <span className="text-[10px] text-zinc-400">Mock Member</span>
          </div>
          <button
            type="button"
            onClick={handleQuickDemo}
            disabled={isLoading}
            className="w-full py-2.5 px-3 rounded-xl bg-[#f9c93c] hover:bg-[#f9c93c] text-[#26262a] font-bold text-xs tracking-wide active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 border-0"
          >
            {isLoading ? (
              <span className="animate-spin text-sm">🔄</span>
            ) : (
              <span>👑</span>
            )}
            <span>เข้าสู่ระบบทันที (1-Click Demo)</span>
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username / Phone Field */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              บัญชีผู้ใช้ หรือ เบอร์โทรศัพท์
            </label>
            <div className="flex items-center h-11 px-3.5 bg-[#0e0e0e] border-0 rounded-xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <input
                type="text"
                placeholder="กรอกชื่อผู้ใช้ หรือ เบอร์โทรศัพท์"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              รหัสผ่าน
            </label>
            <div className="flex items-center h-11 px-3.5 bg-[#0e0e0e] border-0 rounded-xl focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="รหัสผ่าน / PIN"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm ml-2"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-zinc-300 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-[#0a0a0a] border border-purple-500/40 text-purple-600 focus:ring-0 cursor-pointer"
              />
              <span>จำฉันไว้</span>
            </label>
            <a
              href="#forgot"
              className="text-purple-300 hover:text-white transition-colors"
            >
              ลืมรหัสผ่าน?
            </a>
          </div>

          {/* Login Submit Button (button-dark-purple primary style) */}
          <button
            type="submit"
            disabled={isLoading}
            className="button-dark-purple w-full h-11 mt-2 text-sm cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading && <span className="animate-spin">🔄</span>}
            <span>เข้าสู่ระบบ</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-500/20" />
            </div>
            <span className="relative z-10 bg-[#141414] px-3 text-xs text-zinc-500">
              หรือ
            </span>
          </div>

          {/* LINE Login Button (Solid Color, No Drop Shadow) */}
          <button
            type="button"
            onClick={handleQuickDemo}
            className="w-full h-11 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 border-0"
          >
            <span className="text-xl font-black">LINE</span>
            <span>เข้าสู่ระบบด้วย LINE</span>
          </button>
        </form>

        {/* Modal Footer */}
        <div className="mt-5 text-center text-xs text-zinc-400">
          <span>ยังไม่มีบัญชีผู้ใช้? </span>
          <button
            type="button"
            onClick={() => onSwitchToRegister()}
            className="font-bold text-purple-400 hover:text-purple-300 hover:underline cursor-pointer"
          >
            สมัครสมาชิกฟรี
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-purple-500/15 flex items-center justify-center gap-2 text-[11px] text-zinc-500">
          <span>🇹🇭 Supported by</span>
          <span className="font-bold text-zinc-300">XGAMBET</span>
        </div>
      </div>
    </div>
  );
};
