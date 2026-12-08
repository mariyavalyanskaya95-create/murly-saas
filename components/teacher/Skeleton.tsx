// Сірі заготовки карток, поки кабінет вантажиться: сторінка не «стрибає» і не порожня
export default function TSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div className="t-page t-skel" role="status" aria-live="polite" aria-label="…">
      <div className="t-skel__line t-skel__line--h" />
      <div className="t-skel__line t-skel__line--s" />
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className="t-skel__card">
          <div className="t-skel__line t-skel__line--m" />
          <div className="t-skel__line" />
          <div className="t-skel__line t-skel__line--s" />
        </div>
      ))}
    </div>
  );
}
