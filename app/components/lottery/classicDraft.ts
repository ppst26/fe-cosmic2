import { uniquePermutations } from "./lotteryUtils";

export type Choice = { id: string; label: string; digits: number; rate: number; options?: string[] };
export type PickLine = { typeKey: string; number: string };
export type Row = PickLine & { amount: number };
export type Saved = { name: string; lines: PickLine[] };
export const keyOf = (line: PickLine) => line.typeKey + ":" + line.number;
export const money = (value: number) => "฿ " + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function combine(rows: Row[], lines: PickLine[], types: Choice[]) {
  const seen = new Set(rows.map(keyOf));
  const next = rows.slice();
  for (const line of lines) {
    const type = types.find(t => t.id === line.typeKey ||
      (t.id === "three_top_tod" && line.typeKey === "three_tod") ||
      (t.id === "three_tod" && line.typeKey === "three_top_tod"));
    if (!type || !(type.options ? type.options.includes(line.number) :
      /^\d+$/.test(line.number) && line.number.length === type.digits)) continue;
    const row = { typeKey: type.id, number: line.number, amount: 0 };
    if (seen.has(keyOf(row))) continue;
    seen.add(keyOf(row));
    next.push(row);
  }
  return next;
}

export function winNumbers(input: string, digits: number, doubles: boolean, reverse: boolean) {
  const pool = [...new Set(input)];
  const values = new Set<string>();
  function select(prefix: string, start: number) {
    if (prefix.length === digits) {
      for (const n of reverse ? uniquePermutations(prefix) : [prefix]) values.add(n);
      return;
    }
    for (let i = start; i < pool.length; i++) select(prefix + pool[i], doubles ? i : i + 1);
  }
  select("", 0);
  return [...values];
}

export function shortcuts(index: number, digit: string) {
  if (index === 5) return Array.from({ length: 10 }, (_, i) => String(i).repeat(3));
  return Array.from({ length: 100 }, (_, i) => String(i).padStart(2,"0")).filter(n => [
    n.includes(digit), +n % 2 === 0, +n % 2 === 1, +n >= 50, +n < 50, false,
    n[0] === n[1], n.startsWith(digit), n.endsWith(digit),
  ][index]);
}
