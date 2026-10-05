/**
 * มาตรฐานช่องกรอก — ฟอร์มสมัคร/ล็อกอิน (พอร์ตจาก glass)
 */

export const PHONE_DIGIT_LENGTH = 10;
export const BANK_ACCOUNT_MIN_DIGITS = 10;
export const BANK_ACCOUNT_MAX_DIGITS = 12;
export const PASSWORD_MIN_LENGTH = 6;
export const PASSWORD_MAX_LENGTH = 32;
export const PERSON_NAME_MAX_LENGTH = 40;

export function digitsOnly(raw: string, maxDigits: number): string {
  return raw.replace(/\D/g, "").slice(0, maxDigits);
}

export function sanitizePhone(raw: string): string {
  return digitsOnly(raw, PHONE_DIGIT_LENGTH);
}

export function isThaiMobilePhone(value: string): boolean {
  return /^0\d{9}$/.test(value);
}

export function sanitizeBankAccount(raw: string): string {
  return digitsOnly(raw, BANK_ACCOUNT_MAX_DIGITS);
}

export function isBankAccountNumber(value: string): boolean {
  return new RegExp(`^\\d{${BANK_ACCOUNT_MIN_DIGITS},${BANK_ACCOUNT_MAX_DIGITS}}$`).test(value);
}

export function sanitizePassword(raw: string): string {
  return raw.slice(0, PASSWORD_MAX_LENGTH);
}

export function isPasswordLengthOk(value: string): boolean {
  return value.length >= PASSWORD_MIN_LENGTH && value.length <= PASSWORD_MAX_LENGTH;
}

const PERSON_NAME_DISALLOWED = /[^\u0E00-\u0E7Fa-zA-Z .'-]/;

export function sanitizePersonName(raw: string): string {
  return raw.replace(/[^\u0E00-\u0E7Fa-zA-Z .'-]/g, "").slice(0, PERSON_NAME_MAX_LENGTH);
}

export function isPersonName(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > PERSON_NAME_MAX_LENGTH) return false;
  return !PERSON_NAME_DISALLOWED.test(trimmed);
}
