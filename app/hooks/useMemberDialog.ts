"use client";

import { useEffect, useRef } from "react";

// A nested dialog may outlive its host while route transitions finish.
const activePanels = new Set<HTMLElement>();
let originalOverflow = "";

export function useMemberDialog(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = panel.current;
    if (!open || !node) return;
    const trigger = document.activeElement;
    if (activePanels.size === 0) originalOverflow = document.body.style.overflow;
    activePanels.add(node);
    document.body.style.overflow = "hidden";
    node.querySelector<HTMLElement>("button:enabled")?.focus({ preventScroll: true });
    return () => {
      const wasTop = Array.from(activePanels).at(-1) === node;
      activePanels.delete(node);
      if (activePanels.size === 0) document.body.style.overflow = originalOverflow;
      if (wasTop && trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || !panel.current) return;
      if (document.querySelector('[role="listbox"][data-state="open"],[role="menu"][data-state="open"]')) return;
      const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"],[role="alertdialog"][aria-modal="true"],dialog[open]');
      const top = Array.from(dialogs).reverse().find(el => !el.closest('[data-presence="closed"]') && el.getClientRects().length);
      if (top && top !== panel.current && !top.contains(panel.current)) return;
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key !== "Tab" || !panel.current) return;
      const buttons = Array.from(panel.current.querySelectorAll<HTMLElement>(
        'button:enabled,a[href],input:enabled,select:enabled,textarea:enabled,[tabindex="0"]'
      )).filter(el => el.getClientRects().length && !el.closest('[data-presence="closed"]'));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (!first) return;
      if (!panel.current.contains(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);
  return panel;
}
