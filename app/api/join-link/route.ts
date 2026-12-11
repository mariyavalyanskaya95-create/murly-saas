// Посилання вчителя для учнів (/j/<код>): GET віддає (і за потреби створює) код, POST {reset:true} робить новий
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';

export const dynamic = 'force-dynamic';
const ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => ABC[b % ABC.length]).join('');

async function ensure(t: string, reset: boolean) {
  const [row] = await db.query(`teacher_settings?teacher_id=eq.${encodeURIComponent(t)}&select=teacher_id,join_code`);
  if (row?.join_code && !reset) return String(row.join_code);
  const code = newCode();
  if (row) await db.patchWhere(`teacher_settings?teacher_id=eq.${encodeURIComponent(t)}`, { join_code: code });
  else await db.insert('teacher_settings', [{ teacher_id: t, join_code: code }]);
  return code;
}

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  return NextResponse.json({ code: await ensure(userId, false) });
}

export async function POST() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  return NextResponse.json({ code: await ensure(userId, true) });
}
