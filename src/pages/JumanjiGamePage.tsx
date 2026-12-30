import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Dices,
  ExternalLink,
  RotateCcw,
  Timer,
  Trophy,
  Users,
  Volume2,
} from 'lucide-react';
import { AppRoute } from '../types';
import { BoardTile, JUMANJI_TILES } from '../data/gamesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { sfx } from '../utils/audio';
import { speakText } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface JumanjiGamePageProps {
  onNavigate: (r: AppRoute) => void;
}

const PLAYER_COLORS = ['#3AE08F', '#E69D45', '#6BA0A8', '#C92E24'];
const PLAYER_LABELS = ['Explorer 1', 'Explorer 2', 'Explorer 3', '#4 Team'];

const TILE_BADGE: Record<BoardTile['type'], string> = {
  start: 'bg-forest text-emeraldMint',
  monologue: 'bg-emeraldMint-soft text-forest',
  duel: 'bg-skyTeal-soft text-skyTeal-deep',
  taboo: 'bg-storyAmber-soft text-storyAmber-deep',
  twister: 'bg-editorialRed-soft text-editorialRed',
  mystery: 'bg-[#EDE7F6] text-[#4527A0]',
  vine: 'bg-[#D6F5E3] text-[#0D6B3C]',
  mud: 'bg-[#EFE2D5] text-[#6B4226]',
  finish: 'bg-storyAmber text-forest-deep',
};

export const JumanjiGamePage: React.FC<JumanjiGamePageProps> = ({ onNavigate }) => {
  const { progress, markGamePlayed, awardXp } = useProgress();
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [playerCount, setPlayerCount] = useState(2);
  const [positions, setPositions] = useState<number[]>([0, 0, 0, 0]);
  const [turn, setTurn] = useState(0);
  const [dieValue, setDieValue] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [activeTile, setActiveTile] = useState<BoardTile>(JUMANJI_TILES[0]);
  const [winner, setWinner] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'jumanji')!;

  useEffect(() => {
    if (countdown === null || countdown <= 0) return;
    const id = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  const rollDice = () => {
    if (rolling || winner !== null) return;
    setRolling(true);
    setCountdown(null);
    sfx.dice(progress.soundEnabled);

    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1;
      setDieValue(roll);
      setRolling(false);

      setPositions((prev) => {
        const next = [...prev];
        let target = Math.min(JUMANJI_TILES.length - 1, next[turn] + roll);
        const landed = JUMANJI_TILES[target];
        setActiveTile(landed);
        if (landed.moveDelta) {
          target = Math.max(0, Math.min(JUMANJI_TILES.length - 1, target + landed.moveDelta));
        }
        next[turn] = target;

        if (target === JUMANJI_TILES.length - 1) {
          setWinner(turn);
          markGamePlayed('jumanji-safari', 120, 'Jumanji Speaking Safari', {
            source: 'jumanji',
            title: 'Jumanji Speaking Safari',
            level: progress.cefrLevel,
            vocabulary: 4.0,
            grammar: 3.5,
            pronunciation: 4.0,
            interaction: 4.5,
          });
        }
        return next;
      });
    }, 550);
  };

  const completeTurn = () => {
    awardXp(10, `Speaking turn completed by ${PLAYER_LABELS[turn]}`, 1);
    setCountdown(null);
    setTurn((t) => (t + 1) % playerCount);
  };

  const resetGame = (count = playerCount) => {
    setPlayerCount(count);
    setPositions([0, 0, 0, 0]);
    setTurn(0);
    setDieValue(1);
    setActiveTile(JUMANJI_TILES[0]);
    setWinner(null);
    setCountdown(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('games')}
          className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Games Arcade
        </button>

        <div className="flex rounded-full border border-forest/15 bg-white p-1">
          <button
            onClick={() => setViewMode('native')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'native' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
            }`}
          >
            Native Board Game
          </button>
          <button
            onClick={() => setViewMode('genially')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'genially' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
            }`}
          >
            <ExternalLink className="h-3 w-3" />
            Genially Original
          </button>
        </div>
      </div>

      {viewMode === 'genially' ? (
        <GeniallyEmbed resource={geniallyRes} onSwitchNative={() => setViewMode('native')} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Board */}
          <div className="overflow-hidden rounded-[2rem] border-2 border-[#593A21] bg-[#2D1F14] p-5 text-parchment shadow-tactile-dark lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="pill-badge bg-storyAmber/20 text-storyAmber">
                  Board Game · Hot-Seat Ready
                </span>
                <h1 className="mt-1 font-editorial text-2xl font-bold sm:text-3xl">
                  Jumanji: Speaking Safari
                </h1>
              </div>

              <div className="flex items-center gap-1.5 rounded-full bg-white/10 p-1">
                <Users className="ml-2 h-3.5 w-3.5 text-storyAmber" />
                {[1, 2, 3, 4].map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => resetGame(cnt)}
                    className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold ${
                      playerCount === cnt ? 'bg-storyAmber text-forest-deep' : 'text-white/75'
                    }`}
                  >
                    {cnt}P
                  </button>
                ))}
              </div>
            </div>

            {/* 4x4 Winding Board Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {JUMANJI_TILES.map((tile) => {
                const occupants = Array.from({ length: playerCount })
                  .map((_, i) => i)
                  .filter((i) => positions[i] === tile.index);
                const isActive = activeTile.index === tile.index;
                return (
                  <button
                    key={tile.index}
                    onClick={() => setActiveTile(tile)}
                    className={`relative flex min-h-[92px] flex-col justify-between rounded-2xl border-2 p-2.5 text-left transition ${
                      isActive
                        ? 'border-emeraldMint bg-[#FBF7EE] text-forest shadow-lg'
                        : 'border-[#6D4C32] bg-[#F5EFE0]/95 text-forest hover:border-storyAmber'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-bold text-ink-subtle">
                        {tile.index === 0 ? 'START' : tile.index === 15 ? 'END' : `#${tile.index}`}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${TILE_BADGE[tile.type]}`}>
                        {tile.type}
                      </span>
                    </div>
                    <div className="font-editorial text-xs font-bold leading-snug sm:text-sm">
                      {tile.label}
                    </div>
                    <div className="flex h-5 items-center gap-1">
                      {occupants.map((pIdx) => (
                        <span
                          key={pIdx}
                          title={PLAYER_LABELS[pIdx]}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white font-mono text-[9px] font-bold text-forest-deep shadow"
                          style={{ backgroundColor: PLAYER_COLORS[pIdx] }}
                        >
                          {pIdx + 1}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Dice & Speaking Card */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-parchment-border bg-white shadow-tactile">
              <img
                src="/assets/game-jumanji.jpg"
                alt="Jungle Adventure Board"
                className="h-36 w-full object-cover"
              />
              <div className="p-5">
                {winner !== null ? (
                  <div className="text-center">
                    <Trophy className="mx-auto mb-2 h-10 w-10 text-storyAmber" />
                    <h2 className="font-editorial text-2xl font-bold text-forest">
                      {PLAYER_LABELS[winner]} Wins!
                    </h2>
                    <p className="mt-1 text-xs text-ink-muted">
                      Deliver a 15-second acceptance speech aloud to claim the Golden Crown!
                    </p>
                    <button
                      onClick={() => resetGame()}
                      className="tactile-btn mt-4 w-full rounded-xl bg-forest px-4 py-3 text-sm text-emeraldMint shadow-btn-forest"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Play Again
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-ink-subtle">
                          Current Turn
                        </div>
                        <div className="flex items-center gap-2 font-editorial text-lg font-bold text-forest">
                          <span
                            className="inline-block h-3.5 w-3.5 rounded-full"
                            style={{ backgroundColor: PLAYER_COLORS[turn] }}
                          />
                          {PLAYER_LABELS[turn]}
                        </div>
                      </div>
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-forest bg-parchment font-mono text-2xl font-bold text-forest shadow ${
                          rolling ? 'animate-dice-spin' : ''
                        }`}
                      >
                        {dieValue}
                      </div>
                    </div>

                    <button
                      onClick={rollDice}
                      disabled={rolling}
                      className="tactile-btn mt-4 w-full rounded-2xl bg-storyAmber px-4 py-3 text-sm text-forest-deep shadow-btn-amber disabled:opacity-50"
                    >
                      <Dices className="h-4 w-4" />
                      {rolling ? 'Rolling...' : 'Roll Dice'}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Active Challenge Card */}
            <div className="paper-surface flex flex-1 flex-col justify-between rounded-3xl p-5">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className={`pill-badge text-[10px] ${TILE_BADGE[activeTile.type]}`}>
                    {activeTile.label}
                  </span>
                  <button
                    onClick={() => speakText(activeTile.prompt)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-parchment-warm text-forest hover:bg-emeraldMint-soft"
                    title="Hear speaking challenge"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-editorial text-lg font-bold leading-snug text-forest">
                  {activeTile.prompt}
                </p>
                {activeTile.tip && (
                  <p className="mt-2 rounded-xl bg-parchment-warm p-3 text-xs text-ink-muted">
                    <strong>Language Tip:</strong> {activeTile.tip}
                  </p>
                )}
              </div>

              <div className="mt-5 space-y-2.5">
                {activeTile.seconds && (
                  <button
                    onClick={() => setCountdown(activeTile.seconds!)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-parchment-border bg-parchment px-4 py-2 font-mono text-xs font-bold text-forest hover:bg-parchment-warm"
                  >
                    <Timer className="h-4 w-4 text-editorialRed" />
                    {countdown !== null
                      ? countdown === 0
                        ? 'Time up — great speaking!'
                        : `Speaking timer: ${countdown}s`
                      : `Start ${activeTile.seconds}s Timer`}
                  </button>
                )}
                {winner === null && (
                  <button
                    onClick={completeTurn}
                    className="tactile-btn w-full rounded-xl bg-forest px-4 py-3 text-sm text-emeraldMint shadow-btn-forest"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Done Speaking → Next Player
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
