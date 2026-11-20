"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { cn } from "@/lib/utils";

/** dropdown ตัวกรอง — shadcn Select + token ธีม */
export function CosmicSelectField({
  value,
  onValueChange,
  options,
  triggerClassName,
  contentClassName,
  ...rest
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
  triggerClassName?: string;
  contentClassName?: string;
  "aria-label"?: string;
  /** คงไว้เพื่อ compat กับ glass — ไม่มีผลต่อสไตล์ */
  variant?: "glass" | "solid";
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={cn("min-h-10 w-full text-sm", triggerClassName)} aria-label={rest["aria-label"]}>
        <SelectValue>{options.find((option) => option.value === value)?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
