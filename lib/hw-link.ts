// Домашка за посиланням: спільне для сервера
import { createHash } from 'crypto';
import { SECTION_TYPES, normalizeSections, parseSection, type Answers, type Section, type SectionType } from './exercise';

export const TOKEN_RE = /^[a-z0-9]{14}$/;
export const newToken = () => {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  // відкидаємо байти поза рівним діапазоном, щоб усі символи були однаково ймовірні
  let s = '';
  while (s.length < 14) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 248 && s.length < 14) s += abc[b % abc.length];
  return s;
};
export const hashKey = (k: string) => createHash('sha256').update(`hw-link:${k}`).digest('hex');

// Секції з уроку (текст редактора) або з конструктора. Голосові відповіді потребують кабінету, тож їх пропускаємо
export function linkSections(p: { itemsText?: unknown; items?: unknown }): Section[] {
  const ok = new Set<string>(SECTION_TYPES.map((x) => x.id));
  const out: Section[] = Array.isArray(p.itemsText)
    ? (p.itemsText as Record<string, unknown>[]).slice(0, 40).filter((x) => ok.has(String(x?.type)))
      .map((x) => parseSection(String(x.type) as SectionType, String(x.instruction ?? '').slice(0, 300), String(x.text ?? '').slice(0, 12000)))
    : Array.isArray(p.items) ? (p.items as Section[]).slice(0, 40).filter((s) => s && ok.has(String(s.type)) && Array.isArray(s.tasks)) : [];
  return (normalizeSections(out) ?? []).filter((s) => s.type !== 'voice' && s.tasks.length);
}

// Учневі до здачі правильних відповідей не віддаємо
export function hideAnswers(sections: Section[]): Section[] {
  return sections.map((s) => ({
    type: s.type, instruction: s.instruction, ...(s.image ? { image: s.image } : {}),
    tasks: s.tasks.map((t) => ({
      ...(t.prompt !== undefined ? { prompt: t.prompt } : {}),
      ...(t.parts ? { parts: t.parts.map((p) => (p.t === 'gap' ? { t: 'gap' as const, answers: [] } : p.t === 'choice' ? { t: 'choice' as const, options: [...p.options].sort((a, b) => a.localeCompare(b)) } : p)) } : {}),
    })),
  }));
}

export function cleanAnswers(sections: Section[], raw: unknown): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== 'object') return out;
  const a = raw as Record<string, unknown>;
  sections.forEach((s, si) => s.tasks.forEach((t, ti) => {
    const n = Math.max(1, t.parts?.length ?? 1);
    for (let pi = 0; pi < n; pi++) { const k = `${si}.${ti}.${pi}`; if (Object.prototype.hasOwnProperty.call(a, k) && typeof a[k] === 'string' && (a[k] as string).trim()) out[k] = (a[k] as string).slice(0, 4000); }
  }));
  return out;
}
export const cleanName = (v: unknown) => String(v ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
