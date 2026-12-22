export function validBankDeposit(amount: number) {
  return Number.isInteger(amount) && amount >= 100 && amount <= 1_000_000;
}

export function maskedAccount(account: string) {
  const digits = account.replace(/\D/g, "");
  return digits.length >= 4 ? "•••• " + digits.slice(-4) : "••••";
}

export function transferSeconds(start: number, now: number) {
  return Math.max(0, Math.ceil((start + 15 * 60_000 - now) / 1000));
}

export function slipError(file: Pick<File, "type" | "size">) {
  if (!file.type.startsWith("image/") || file.size <= 0) return "image";
  return file.size > 10 * 1024 * 1024 ? "size" : null;
}
