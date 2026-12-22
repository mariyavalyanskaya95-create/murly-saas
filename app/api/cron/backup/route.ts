import { NextResponse } from 'next/server';
import { backupDaily } from '@/lib/backup';
import { encryptOldPins } from '@/lib/pin-crypt';
import { alertOwner } from '@/lib/alert';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const ok = secret ? req.headers.get('authorization') === `Bearer ${secret}` : (req.headers.get('user-agent') || '').includes('vercel-cron');
  if (!ok) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const r = await backupDaily().catch((e) => ({ ok: false, failed: [String(e)] }));
  if (!r.ok) await alertOwner({ message: `Копия базы не сохранилась: ${('failed' in r && r.failed ? r.failed : []).join('; ')}`, path: '/api/cron/backup', where: 'backup' });
  // шифруємо старі PIN лише після вдалої копії
  const pins = r.ok ? await encryptOldPins().catch((e) => { console.error(e); return -1; }) : 0;
  return NextResponse.json({ ...r, pins });
}
