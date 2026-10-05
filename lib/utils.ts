type ClassValue = ClassValue[] | string | number | boolean | null | undefined;

/**
 * Pure TypeScript className merging utility (Zero external dependencies).
 * Combines classes and cleanly eliminates false, null, undefined, and empty values.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  function parse(val: ClassValue): void {
    if (!val) return;
    if (typeof val === "string" || typeof val === "number") {
      const trimmed = String(val).trim();
      if (trimmed) classes.push(trimmed);
    } else if (Array.isArray(val)) {
      val.forEach(parse);
    }
  }

  inputs.forEach(parse);
  return classes.join(" ");
}
