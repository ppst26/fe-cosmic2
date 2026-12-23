"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import { useEverOpen } from "@/lib/useEverOpen";
import type { MobileMenuDialog as MobileMenu } from "@/components/MobileMenuDialog";
import type { DesktopMenuDrawer as DesktopMenu } from "./DesktopMenuDrawer";

const Mobile = dynamic(() => import("@/components/MobileMenuDialog").then(m => m.MobileMenuDialog));
const Desktop = dynamic(() => import("./DesktopMenuDrawer").then(m => m.DesktopMenuDrawer));

/** Keep mounted after first opening so state and closing transitions are preserved. */
export function MobileMenuDialog(props: ComponentProps<typeof MobileMenu>) {
  const mounted = useEverOpen(props.isOpen);
  return mounted ? <Mobile {...props} /> : null;
}
export function DesktopMenuDrawer(props: ComponentProps<typeof DesktopMenu>) {
  const mounted = useEverOpen(props.isOpen);
  return mounted ? <Desktop {...props} /> : null;
}
