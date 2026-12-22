import { mockResult } from "./mock";

export type SupportMessage = { text: string; image?: string; time: number; incoming?: boolean };

// Local preview only. No private staging conversations or outbound messages.
const threads = new Map<string, SupportMessage[]>();

export function getThread(owner: string) {
  return mockResult(threads.get(owner) ?? []);
}

export async function sendMessage(owner: string, text: string, file?: File) {
  const image = file ? await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  }) : undefined;
  const messages = [...(threads.get(owner) ?? []), { text, image, time: Date.now() }].slice(-50);
  threads.set(owner, messages);
  return messages;
}
