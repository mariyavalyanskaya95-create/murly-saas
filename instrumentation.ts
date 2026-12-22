// Помилки на сервері (сторінки й API) летять власниці в Telegram
export async function onRequestError(err: unknown, request: { path: string }) {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { alertOwner } = await import('./lib/alert');
    const e = err as { message?: string; digest?: string };
    await alertOwner({ message: e?.message || String(err), path: request.path, where: 'server', digest: e?.digest });
  }
}
