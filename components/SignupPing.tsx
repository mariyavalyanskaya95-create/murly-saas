'use client';
// Подія реєстрації для GA4, GTM і Clarity: щойно створений акаунт (до 30 хв), один раз на людину
import { useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { track } from '@/lib/track';

type W = { clarity?: (...a: unknown[]) => void };

export default function SignupPing() {
  const { isLoaded, user } = useUser();
  useEffect(() => {
    if (!isLoaded || !user?.createdAt) return;
    if (Date.now() - new Date(user.createdAt).getTime() > 30 * 60000) return;
    const key = `murly:signup:${user.id}`;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { /* */ }
    const role = String((user.unsafeMetadata as { role?: string } | undefined)?.role ?? 'unknown');
    track('sign_up', { method: role });
    try { (window as unknown as W).clarity?.('set', 'role', role); } catch { /* */ }
  }, [isLoaded, user]);
  return null;
}
