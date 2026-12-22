// Сповіщення власниці в Telegram, коли на сайті щось зламалося.
// Однакова помилка приходить не частіше ніж раз на 6 годин і не більше 10 повідомлень на добу.
import { createHash } from 'crypto';
import { db, dbReady } from './db';
import { esc, tgReady, tgSend } from './telegram';

export async function alertOwner(e: { message: string; path?: string; where?: string; digest?: string }) {
  const message = String(e.message || '').slice(0, 300);
  // дрібниці, які сайт не ламають
  if (!message || /NEXT_(NOT_FOUND|REDIRECT|HTTP)|ResizeObserver|AbortError|aborted|Load failed|Failed to fetch|ChunkLoadError|extension:\/\//i.test(message)) return;
  console.error('[alert]', e.where, e.path, message);
  if (!dbReady() || !tgReady()) return;
  const path = String(e.path || '').split('?')[0].slice(0, 120);
  const hash = createHash('sha256').update(`${message}|${path.replace(/[0-9a-f-]{16,}/gi, ':id')}`).digest('hex').slice(0, 24);
  try {
    // функція сама рахує повтори й каже, чи час писати
    const send = await db.rpc('note_error', { p_hash: hash, p_message: message, p_path: path, p_place: String(e.where || '').slice(0, 20) });
    if (send !== true) return;
    const owners = await db.query('teacher_settings?is_owner=eq.true&tg_chat_id=not.is.null&select=tg_chat_id');
    for (const o of owners) await tgSend(String(o.tg_chat_id), `<b>На сайте ошибка</b>\nСтраница: ${esc(path || '?')}\n${esc(message)}\n\nПерешли это Claude, он разберётся.`);
  } catch (x) { console.error('[alert] not sent', x); }
}
