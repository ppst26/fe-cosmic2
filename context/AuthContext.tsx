"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { RegisterRequestBody } from "@/types/signup";

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  phone: string;
  vipTier: string;
  balance: number;
  diamonds: number;
  points: number;
  unreadNotiCount: number;
  avatar: string;
  /** preset รูปโปรไฟล์ (avatar-N) — ไม่มี = ยังไม่เลือก */
  avatarPresetId?: string;
  accountNumber: string;
  referralCount: number;
  commissionEarned: number;
  loginAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  isBalanceHidden: boolean;
  isRefreshingBalance: boolean;
  login: (username: string, password?: string) => Promise<{ success: boolean; message: string }>;
  register: (body: RegisterRequestBody) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  toggleHideBalance: () => void;
  refreshBalance: () => Promise<void>;
  quickLoginDemo: () => Promise<void>;
  updateAvatarPreset: (presetId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [isRefreshingBalance, setIsRefreshingBalance] = useState(false);

  // Check saved session on mount
  useEffect(() => {
    const saved = localStorage.getItem("cm_legend_mock_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.diamonds) {
          parsed.diamonds = 28450;
        }
        if (parsed.points === undefined || parsed.points === null) {
          parsed.points = 1580;
        }
        setUser(parsed);
      } catch (e) {
        localStorage.removeItem("cm_legend_mock_user");
      }
    }
  }, []);

  const login = async (username: string, password = "") => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem("cm_legend_mock_user", JSON.stringify(data.user));
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || "เข้าสู่ระบบไม่สำเร็จ" };
      }
    } catch (err) {
      return { success: false, message: "เชื่อมต่อเซิร์ฟเวอร์ขัดข้อง" };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      localStorage.removeItem("cm_legend_mock_user");
    }
  };

  const register = async (body: RegisterRequestBody) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem("cm_legend_mock_user", JSON.stringify(data.user));
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || "สมัครไม่สำเร็จ" };
    } catch {
      return { success: false, message: "เชื่อมต่อเซิร์ฟเวอร์ขัดข้อง" };
    } finally {
      setIsLoading(false);
    }
  };

  const quickLoginDemo = async () => {
    await login("pp_legend", "123456");
  };

  const updateAvatarPreset = (presetId: string) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, avatarPresetId: presetId };
      localStorage.setItem("cm_legend_mock_user", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleHideBalance = () => {
    setIsBalanceHidden((prev) => !prev);
  };

  const refreshBalance = async () => {
    if (!user) return;
    setIsRefreshingBalance(true);
    await new Promise((r) => setTimeout(r, 600));
    // Simulate slight winning or bonus change
    setUser((prev) => {
      if (!prev) return null;
      const diff = Math.random() > 0.5 ? 250 : -100;
      const updated = {
        ...prev,
        balance: +(prev.balance + diff).toFixed(2),
        diamonds: Math.max(0, (prev.diamonds ?? 28450) + diff),
        points: 1580.00,
      };
      localStorage.setItem("cm_legend_mock_user", JSON.stringify(updated));
      return updated;
    });
    setIsRefreshingBalance(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        isBalanceHidden,
        isRefreshingBalance,
        login,
        register,
        logout,
        toggleHideBalance,
        refreshBalance,
        quickLoginDemo,
        updateAvatarPreset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Export default สำหรับ compatibility
export default AuthProvider;
