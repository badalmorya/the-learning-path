import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Drama,
  ExternalLink,
  Eye,
  EyeOff,
  Timer,
  Volume2,
} from 'lucide-react';
import { AppRoute } from '../types';
import { ROLEPLAY_MISSIONS } from '../data/gamesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { speakText } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface RolePlayGamePageProps {
  onNavigate: (r: AppRoute) => void;
}

export const RolePlayGamePage: React.FC<RolePlayGamePageProps> = ({ onNavigate }) => {
  const { progress, markGamePlayed } = useProgress();
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [missionIdx, setMissionIdx] = useState(0);
  const [showTwistA, setShowTwistA] = useState(false);
  const [showTwistB, setShowTwistB] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  const mission = ROLEPLAY_MISSIONS[missionIdx];
  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'roleplay')!;

  useEffect(() => {
    if (!running || secondsLeft === null || secondsLeft <= 0) {
      if (secondsLeft === 0) setRunning(false);
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => (s !== null ? s - 1 : null)), 1000);
    return () => clearTimeout(id);
  }, [running, secondsLeft]);

  const startTimer = () => {
    setSecondsLeft(90);
    setRunning(true);
  };

  const selectMission = (idx: number) => {
    setMissionIdx(idx);
    setShowTwistA(false);
    setShowTwistB(false);
    setRunning(false);
    setSecondsLeft(null);
  };

  const finishMission = () => {
    markGamePlayed(`roleplay:${mission.id}`, 95, mission.title, {
      source: 'roleplay',
      title: `Role-Play: ${mission.title}`,
      level: mission.level,
      vocabulary: 4.0,
      grammar: 3.5,
      pronunciation: 4.0,
      interaction: 4.5,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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
            Native Character Deck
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
        <div className="space-y-6">
          {/* Banner */}
          <div className="relative overflow-hidden rounded-[2rem] bg-forest text-parchment shadow-tactile-dark">
            <img
              src="/assets/game-roleplay.jpg"
              alt="Role-Playing Arena theater stage"
              className="h-48 w-full object-cover opacity-55 sm:h-56"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest-deep/65 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <span className="pill-badge mb-2 w-fit bg-editorialRed text-white">
                <Drama className="h-3.5 w-3.5" />
                Character Mission Studio
              </span>
              <h1 className="font-editorial text-2xl font-bold sm:text-4xl">
                {mission.emoji} {mission.title}
              </h1>
              <p className="mt-1 text-xs text-parchment/85 sm:text-sm">
                Setting: {mission.setting} · CEFR {mission.level}
              </p>
            </div>
          </div>

          {/* Deck Selector */}
          <div className="flex flex-wrap gap-2">
            {ROLEPLAY_MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => selectMission(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  idx === missionIdx
                    ? 'bg-forest text-emeraldMint'
                    : 'border border-parchment-border bg-parchment-card text-ink-muted hover:text-forest'
                }`}
              >
                {m.emoji} {m.title} ({m.level})
              </button>
            ))}
          </div>

          {/* Split Role A & B Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Role A */}
            <div className="paper-surface flex flex-col justify-between rounded-3xl border-t-4 border-t-emeraldMint-deep p-6">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="pill-badge bg-emeraldMint-soft text-forest">Player A</span>
                  <button
                    onClick={() => speakText(`Player A, ${mission.roleA.name}. ${mission.roleA.goal}`)}
                    className="rounded-full bg-parchment-warm p-2 text-forest hover:bg-emeraldMint-soft"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-forest">
                  {mission.roleA.name}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{mission.roleA.goal}</p>
              </div>
              <div className="mt-5">
                <button
                  onClick={() => setShowTwistA((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emeraldMint-deep/30 bg-emeraldMint-soft/50 px-3.5 py-2 text-xs font-bold text-forest"
                >
                  {showTwistA ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showTwistA ? 'Hide Secret Twist' : 'Reveal Secret Twist'}
                </button>
                {showTwistA && (
                  <p className="mt-2 rounded-xl bg-forest p-3 text-xs text-emeraldMint">
                    {mission.roleA.secretTwist}
                  </p>
                )}
              </div>
            </div>

            {/* Role B */}
            <div className="paper-surface flex flex-col justify-between rounded-3xl border-t-4 border-t-storyAmber p-6">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="pill-badge bg-storyAmber-soft text-storyAmber-deep">Player B</span>
                  <button
                    onClick={() => speakText(`Player B, ${mission.roleB.name}. ${mission.roleB.goal}`)}
                    className="rounded-full bg-parchment-warm p-2 text-forest hover:bg-storyAmber-soft"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-forest">
                  {mission.roleB.name}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{mission.roleB.goal}</p>
              </div>
              <div className="mt-5">
                <button
                  onClick={() => setShowTwistB((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-storyAmber/40 bg-storyAmber-soft/60 px-3.5 py-2 text-xs font-bold text-storyAmber-deep"
                >
                  {showTwistB ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showTwistB ? 'Hide Secret Twist' : 'Reveal Secret Twist'}
                </button>
                {showTwistB && (
                  <p className="mt-2 rounded-xl bg-[#2A2218] p-3 text-xs text-storyAmber">
                    {mission.roleB.secretTwist}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Phrase Bank + 90s Timer */}
          <div className="paper-surface flex flex-col justify-between gap-6 rounded-3xl p-6 lg:flex-row lg:items-center">
            <div>
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink-subtle">
                Target Phrases to Weave Into Your Dialogue
              </div>
              <div className="flex flex-wrap gap-2">
                {mission.targetPhrases.map((phrase) => (
                  <button
                    key={phrase}
                    onClick={() => speakText(phrase)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-warm px-3.5 py-1.5 text-xs font-semibold text-forest hover:border-emeraldMint-deep"
                  >
                    <Volume2 className="h-3 w-3 text-emeraldMint-deep" />
                    {phrase}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={startTimer}
                className="inline-flex items-center gap-2 rounded-2xl border border-editorialRed/30 bg-editorialRed-soft px-4 py-3 font-mono text-sm font-bold text-editorialRed"
              >
                <Timer className="h-4 w-4" />
                {secondsLeft === null
                  ? 'Start 90s Timer'
                  : secondsLeft === 0
                  ? 'Bravo — 00:00!'
                  : `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`}
              </button>
              <button
                onClick={finishMission}
                className="tactile-btn rounded-2xl bg-forest px-5 py-3 text-sm text-emeraldMint shadow-btn-forest"
              >
                <CheckCircle2 className="h-4 w-4" />
                Log Mission (+95 XP)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
