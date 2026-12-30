import React from 'react';
import { ArrowRight, Dices, Drama, ExternalLink, Gamepad2, LockOpen } from 'lucide-react';
import { AppRoute } from '../types';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';

interface GamesHubPageProps {
  onNavigate: (r: AppRoute) => void;
}

const GAME_ART: Record<string, { img: string; icon: React.ReactNode; btn: string; badge: string }> = {
  escape: {
    img: './assets/game-escape.jpg',
    icon: <LockOpen className="h-5 w-5" />,
    btn: 'bg-forest text-emeraldMint shadow-btn-forest',
    badge: '4-Room Mystery Quest',
  },
  jumanji: {
    img: './assets/game-jumanji.jpg',
    icon: <Dices className="h-5 w-5" />,
    btn: 'bg-storyAmber text-forest-deep shadow-btn-amber',
    badge: '1–4 Player Dice Board',
  },
  roleplay: {
    img: './assets/game-roleplay.jpg',
    icon: <Drama className="h-5 w-5" />,
    btn: 'bg-editorialRed text-white shadow-btn-red',
    badge: 'Character Deck + Timer',
  },
};

export const GamesHubPage: React.FC<GamesHubPageProps> = ({ onNavigate }) => {
  const { progress } = useProgress();
  const games = GENIALLY_RESOURCES.filter((r) => r.category === 'game');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="pill-badge mb-2 bg-storyAmber-soft text-storyAmber-deep">
            <Gamepad2 className="h-3.5 w-3.5" />
            Genially Connected Arcade
          </span>
          <h1 className="font-editorial text-3xl font-bold text-forest sm:text-4xl">
            Speaking Games Arena
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
            Every game connects your original <strong>Genially</strong> link inside an interactive
            embed frame <em>and</em> includes a full built-in playable speaking edition that works
            without external dependencies.
          </p>
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-3">
        {games.map((g) => {
          const art = GAME_ART[g.kind];
          const played = progress.gamesPlayed.some((id) =>
            g.kind === 'escape'
              ? id === 'escape-library'
              : g.kind === 'jumanji'
              ? id === 'jumanji-safari'
              : id.startsWith('roleplay:')
          );

          return (
            <div
              key={g.id}
              className="paper-surface flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden bg-forest">
                <img
                  src={art.img}
                  alt={g.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-forest-deep/20" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="pill-badge bg-white/90 text-[10px] text-forest backdrop-blur">
                    {art.badge}
                  </span>
                  {played && (
                    <span className="pill-badge bg-emeraldMint text-[10px] text-forest-deep">
                      Played
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="font-mono text-[11px] text-emeraldMint">{g.cefrRange} · {g.duration}</div>
                    <h2 className="font-editorial text-2xl font-bold leading-tight">{g.title}</h2>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                    {art.icon}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-forest">{g.subtitle}</p>
                <p className="mt-2 rounded-xl bg-parchment-warm p-3 text-xs leading-relaxed text-ink-muted">
                  <strong className="text-forest">Pedagogical value:</strong> {g.pedagogyNote}
                </p>

                <div className="mt-auto space-y-2.5 pt-5">
                  <button
                    onClick={() => onNavigate(g.nativeRoute)}
                    className={`tactile-btn focus-ring w-full rounded-2xl px-4 py-3 text-sm ${art.btn}`}
                  >
                    Play & View Genially Embed
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex w-full items-center justify-center gap-1.5 rounded-xl border border-parchment-border bg-parchment px-4 py-2 text-xs font-bold text-ink-muted transition hover:bg-parchment-warm hover:text-forest"
                  >
                    Open Original on Genially <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
