"use client";

import { useCallback, useState } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { LogoutConfirmDialogView } from "@/app/components/auth/LogoutConfirmDialog";

/**
 * เปิด confirm ก่อน logout — API/พฤติกรรมเดียวกับ glass (UI เป็นธีม black-purple)
 */
export function useLogoutConfirm(onSuccess?: () => void) {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const openLogoutConfirm = useCallback(() => setOpen(true), []);

  const handleConfirm = useCallback(async () => {
    setLoading(true);
    try {
      await logout();
      onSuccess?.();
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }, [logout, onSuccess]);

  const LogoutConfirmDialog = useCallback(
    () => (
      <LogoutConfirmDialogView
        open={open}
        onOpenChange={setOpen}
        loading={loading}
        onConfirm={handleConfirm}
      />
    ),
    [open, loading, handleConfirm],
  );

  return { openLogoutConfirm, LogoutConfirmDialog };
}
