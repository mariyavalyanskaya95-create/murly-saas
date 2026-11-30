// Пульт вчителя для пробних НМТ: переклад заголовків, питань і варіантів (DeepL одним запитом, кеш назавжди)
import { unstable_cache } from 'next/cache';
import type { MockVariant } from './types';

export function mockStrings(v: MockVariant) {
  const s = new Set<string>();
  for (const t of v.tasks) {
    if ('title' in t && t.title) s.add(t.title);
    if ('options' in t && t.options) t.options.forEach((o) => s.add(o));
    for (const it of t.items as { q?: string; options?: string[] }[]) {
      if (it.q) s.add(it.q);
      it.options?.forEach((o) => s.add(o));
    }
  }
  return [...s];
}

async function deeplMany(texts: string[], target: string) {
  const key = process.env.DEEPL_API_KEY;
  if (!key) throw new Error('no key');
  const host = key.endsWith(':fx') ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
  const out: string[] = [];
  for (let i = 0; i < texts.length; i += 50) {
    const r = await fetch(`${host}/v2/translate`, {
      method: 'POST',
      headers: { Authorization: `DeepL-Auth-Key ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ text: texts.slice(i, i + 50), source_lang: 'EN', target_lang: target }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    if (!r.ok) throw new Error('deepl ' + r.status);
    const j = (await r.json()) as { translations: { text: string }[] };
    out.push(...j.translations.map((x) => x.text));
  }
  return out;
}

// Помилка не кешується, тож наступне відкриття спробує ще раз
export async function mockTranslations(v: MockVariant, lang: string): Promise<Record<string, string>> {
  const target = lang === 'ru' ? 'RU' : 'UK';
  const texts = mockStrings(v);
  try {
    return await unstable_cache(async () => {
      const tr = await deeplMany(texts, target);
      return Object.fromEntries(texts.map((x, i) => [x, tr[i] ?? '']));
    }, ['mock-key-tr', v.id, target, String(texts.length)], { revalidate: false })();
  } catch {
    return {};
  }
}
