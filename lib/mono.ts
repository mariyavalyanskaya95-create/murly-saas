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
export const codesIn = (s: string) => Array.from(new Set((s.toUpperCase().match(/\b[0-9A-F]{6}\b/g) || [])));
