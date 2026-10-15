"use client";

import { useCallback, useState } from "react";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useT } from "@/lib/i18n/I18nProvider";
import { useToastOptional } from "@/context/ToastContext";
import { LogoutConfirmDialogView } from "@/app/components/auth/LogoutConfirmDialog";

/**
 * เปิด confirm ก่อน logout — API/พฤติกรรมเดียวกับ glass (UI เป็นธีม black-purple)
 */
export function useLogoutConfirm(onSuccess?: () => void) {
  const { logout } = useAuth();
  const t = useT("auth");
  const { showToast } = useToastOptional();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const openLogoutConfirm = useCallback(() => setOpen(true), []);

  const handleConfirm = useCallback(async () => {
    setLoading(true);
    try {
      await logout();
      onSuccess?.();
      setOpen(false);
      showToast(t("logoutConfirm.success"), "success");
    } finally {
      setLoading(false);
    }
  }, [logout, onSuccess, showToast, t]);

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
