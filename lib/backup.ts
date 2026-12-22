// Щоденна копія бази у закритий бакет «backups» (зберігаємо 14 днів).
// Рятує від випадкового видалення. Від втрати всього проєкту Supabase рятує лише тариф Pro.
import { gzipSync } from 'zlib';
import { db, dbReady } from './db';

const URL_ = process.env.SUPABASE_URL || '';
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const KEEP = 14;
const h = (type = 'application/json') => ({ apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': type });
// таблиця → стовпець для стабільного порядку сторінок
const TABLES: Record<string, string> = {
  students: 'id', lessons: 'id', notes: 'id', homework: 'id', words: 'id', payments: 'id', groups: 'id', teacher_settings: 'teacher_id', teacher_profiles: 'teacher_id',
  hw_links: 'id', hw_link_answers: 'id', lesson_plans: 'id', lesson_agenda: 'lesson_id', boards: 'student_id', coin_wallets: 'user_id', shop_orders: 'id', mock_results: 'id', trial_requests: 'id', trial_results: 'id', feedback: 'id', game_saves: 'user_id,game', lesson_reports: 'id', teacher_games: 'id', sheet_answers: 'doc,sid,item', route_progress: 'owner,topic', xp_totals: 'user_id', xp_log: 'id', coin_log: 'id', chat_messages: 'id', feed_posts: 'id', feed_replies: 'id',
};

async function all(table: string, order: string) {
  const out: unknown[] = [];
  for (let from = 0; ; from += 500) {
    const page = await db.query(`${table}?select=*&order=${order.split(',').map((x) => `${x}.asc`).join(',')}&limit=500&offset=${from}`);
    out.push(...page);
    if (page.length < 500) return out;
  }
}

export async function backupDaily() {
  if (!dbReady()) return { ok: false, error: 'db' };
  const data: Record<string, unknown[]> = {}; const failed: string[] = [];
  for (const [t, o] of Object.entries(TABLES)) {
    try { data[t] = await all(t, o); } catch (e) { failed.push(`${t}: ${String(e).slice(0, 120)}`); }
  }
  const day = new Date().toISOString().slice(0, 10);
  const body = gzipSync(JSON.stringify({ day, tables: data }));
  const r = await fetch(`${URL_}/storage/v1/object/backups/murly-${day}.json.gz`, { method: 'POST', headers: { ...h('application/gzip'), 'x-upsert': 'true' }, body: new Uint8Array(body) });
  if (!r.ok) failed.push(`upload ${r.status}`);
  if (!failed.length) {
    // старі копії прибираємо лише після вдалої нової
    const list = await fetch(`${URL_}/storage/v1/object/list/backups`, { method: 'POST', headers: h(), body: JSON.stringify({ prefix: '', limit: 200, sortBy: { column: 'name', order: 'desc' } }) }).then((x) => x.json()).catch(() => []) as { name: string }[];
    const old = (Array.isArray(list) ? list : []).map((x) => x.name).filter((n) => /^murly-\d{4}-\d\d-\d\d\.json\.gz$/.test(n)).slice(KEEP);
    if (old.length) await fetch(`${URL_}/storage/v1/object/backups`, { method: 'DELETE', headers: h(), body: JSON.stringify({ prefixes: old }) }).catch(() => null);
  }
  return { ok: !failed.length, day, kb: Math.round(body.length / 1024), rows: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length])), failed };
}
