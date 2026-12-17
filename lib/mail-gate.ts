// Не більше одного листа на людину за добу (просила Марія 17.12).
// lastMailAt у Clerk privateMetadata + пам’ять у межах одного запуску cron.
import type { clerkClient } from '@clerk/nextjs/server';

type Clerk = Awaited<ReturnType<typeof clerkClient>>;
const GAP = 20 * 3600e3; // cron щодня о 8:00, тож 20 год = «наступного дня можна»
const sentThisRun = new Set<string>();

export function canMail(u: { id: string; privateMetadata?: unknown }) {
  if (sentThisRun.has(u.id)) return false;
  const t = (u.privateMetadata as { lastMailAt?: number } | undefined)?.lastMailAt;
  return !t || Date.now() - t > GAP;
}

export async function markMailed(c: Clerk, id: string) {
  sentThisRun.add(id);
  await c.users.updateUserMetadata(id, { privateMetadata: { lastMailAt: Date.now() } }).catch(() => null);
}
