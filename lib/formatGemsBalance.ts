export function formatGemsBalance(value: number): string {
  return new Intl.NumberFormat("th-TH").format(value);
}
