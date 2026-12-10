// Спільна обгортка публічних сторінок: одна головна область для екранних читачів
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <main id="main" className="mk-main">{children}</main>;
}
