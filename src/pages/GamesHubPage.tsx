import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../types';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';

interface GamesHubPageProps {
  onNavigate: (r: AppRoute) => void;
}

const ART: Record<string, string> = {
  escape: './assets/game-escape.jpg',
  jumanji: './assets/game-jumanji.jpg',
  roleplay: './assets/game-roleplay.jpg',
};

export const GamesHubPage: React.FC<GamesHubPageProps> = ({ onNavigate }) => {
  const games = GENIALLY_RESOURCES.filter((r) => r.category === 'game');

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <h1 className="font-editorial text-3xl font-medium text-ink sm:text-4xl">Games</h1>
      <p className="mt-1.5 text-sm text-ink-muted">Native edition or Genially.</p>

      <div className="mt-8 grid gap-7 md:grid-cols-3">
        {games.map((g) => (
          <article key={g.id} className="group flex flex-col">
            <button
              onClick={() => onNavigate(g.nativeRoute)}
              className="focus-ring overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm"
            >
              <img
                src={ART[g.kind]}
                alt={g.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {g.cefrRange} · {g.duration}
            </div>
            <h2 className="mt-1 font-editorial text-xl font-medium text-ink">{g.title}</h2>
            <div className="mt-3 flex items-center justify-between border-t border-parchment-border pt-2.5 text-xs font-medium">
              <button
                onClick={() => onNavigate(g.nativeRoute)}
                className="inline-flex items-center gap-1 text-forest hover:gap-2 transition-all"
              >
                Play <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-subtle hover:text-ink"
              >
                Genially <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
