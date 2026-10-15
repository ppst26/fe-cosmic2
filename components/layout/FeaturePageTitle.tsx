import React from "react";
import { cn } from "@/lib/utils";

type FeaturePageTitleProps = {
  children: React.ReactNode;
  className?: string;
};

/** หัวข้อหน้าฟีเจอร์ (ไม่ใช่ lobby) — จัดกลาง ใช้ token สีข้อความ */
export function FeaturePageTitle({ children, className }: FeaturePageTitleProps) {
  return <h1 className={cn("feature-page-title", className)}>{children}</h1>;
}
