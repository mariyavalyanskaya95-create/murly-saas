import type { Metadata } from 'next';
import { tr } from '@/lib/i18n-server';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: 'My Story Book | Murly',
    description: t({ uk: 'Склади смішну історію англійською з картинок і слів. Гра для дітей A1-A2.', ru: 'Составь смешную историю на английском из картинок и слов. Игра для детей A1-A2.', en: 'Build a funny English story from pictures and words. A game for kids, A1-A2.' }),
  };
}

export default function StoryPage() {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#fdf1b8" }}>
      <iframe
        src="/games/funny-life-story.html"
        title="My Story Book"
        style={{ border: 0, width: "100%", height: "100%", display: "block" }}
        allow="fullscreen"
      />
    </div>
  );
}
