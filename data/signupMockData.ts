export type SignUpCoverTone =
  | "indigo"
  | "rose"
  | "emerald"
  | "amber"
  | "sky"
  | "violet";

export interface SignUpBankOption {
  id: string;
  label: string;
  coverTone: SignUpCoverTone;
}

export interface SignUpChannelOption {
  id: string;
  label: string;
  coverTone: SignUpCoverTone;
}

const COVER_TONES: SignUpCoverTone[] = [
  "indigo",
  "rose",
  "emerald",
  "amber",
  "sky",
  "violet",
];

function coverToneAt(index: number): SignUpCoverTone {
  return COVER_TONES[index % COVER_TONES.length]!;
}

const BANK_LABELS = [
  "SCB",
  "KBANK",
  "KTB",
  "BAY",
  "CIMBT",
  "TTB",
  "BBL",
  "UOBT",
  "LHFG",
  "SCBT",
  "GSB",
  "KKP",
  "CITI",
  "GHB",
  "BAAC",
  "ISBT",
  "TISCO",
  "CREDIT",
  "TRUEWALLET",
] as const;

const CHANNEL_LABELS = [
  "Facebook",
  "Google",
  "TikTok",
  "Line",
  "YouTube",
  "Instagram",
  "X",
  "Telegram",
  "เว็บแบนเนอร์",
] as const;

export const SIGNUP_BANKS: SignUpBankOption[] = BANK_LABELS.map((label, index) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  coverTone: coverToneAt(index),
}));

export const SIGNUP_CHANNELS: SignUpChannelOption[] = CHANNEL_LABELS.map((label, index) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  coverTone: coverToneAt(index + 2),
}));

export function getSignUpBankById(id: string | null): SignUpBankOption | undefined {
  if (!id) return undefined;
  return SIGNUP_BANKS.find((b) => b.id === id);
}

export function getSignUpChannelById(id: string | null): SignUpChannelOption | undefined {
  if (!id) return undefined;
  return SIGNUP_CHANNELS.find((c) => c.id === id);
}

export function signUpCoverToneClass(tone: SignUpCoverTone): string {
  const map: Record<SignUpCoverTone, string> = {
    indigo: "bg-indigo-600/90",
    rose: "bg-rose-600/90",
    emerald: "bg-emerald-600/90",
    amber: "bg-amber-600/90",
    sky: "bg-sky-600/90",
    violet: "bg-purple-600/90",
  };
  return map[tone];
}

export function fetchSignUpOptions() {
  return { banks: SIGNUP_BANKS, channels: SIGNUP_CHANNELS };
}
