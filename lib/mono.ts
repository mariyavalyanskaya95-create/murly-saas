// Автоприйом оплат з особистої картки monobank: банк надсилає нам кожну операцію (вебхук),
// ми шукаємо в коментарі код замовлення і, якщо сума збігається, одразу надсилаємо матеріали.
// Токен (MONO_TOKEN) власниця бере на api.monobank.ua і сама вставляє у Vercel.
import { createHash } from 'crypto';

const TOKEN = () => process.env.MONO_TOKEN || '';
export const monoReady = () => Boolean(TOKEN());
// секретна частина адреси вебхука (monobank запити не підписує)
export const monoKey = () => createHash('sha256').update(`murly-mono:${TOKEN()}`).digest('hex').slice(0, 32);

export async function setMonoWebhook(origin: string) {
  if (!monoReady()) return { error: 'no_token' } as const;
  const r = await fetch('https://api.monobank.ua/personal/webhook', {
    method: 'POST', headers: { 'X-Token': TOKEN(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ webHookUrl: `${origin}/api/mono/${monoKey()}` }),
  }).catch(() => null);
  if (!r) return { error: 'network' } as const;
  if (!r.ok) return { error: `mono_${r.status}`, text: (await r.text().catch(() => '')).slice(0, 200) } as const;
  return { ok: true } as const;
}

// код замовлення з коментаря: 6 символів [0-9A-F]
// кириличні А, В, С, Е схожі на латинські: люди часто вводять код українською розкладкою
const LAT: Record<string, string> = { 'А': 'A', 'В': 'B', 'С': 'C', 'Е': 'E', 'Д': 'D' };
export const codesIn = (s: string) => {
  const t = s.toUpperCase().replace(/[АВСЕД]/g, (ch) => LAT[ch] || ch);
  return Array.from(new Set(t.match(/(?<![0-9A-Z])[0-9A-F]{6}(?![0-9A-Z])/g) || []));
};
