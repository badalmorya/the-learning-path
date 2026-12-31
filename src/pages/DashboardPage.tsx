import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, Clock, Share2 } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { getLevelInfo } from '../data/geniallyLinks';
import { MISSION_CATALOG, MOOD_OPTIONS, MissionCatalogItem, PLAYER_AVATARS } from '../data/readinessData';
import { buildShareUrl } from '../utils/shareLink';
import { EASE_EDITORIAL } from '../components/Motion';

interface DashboardPageProps {
  onNavigate: (r: AppRoute) => void;
  onRequestMission: (route: AppRoute) => void;
}

interface MissionCardProps {
  mission: MissionCatalogItem;
  index: number;
  done: boolean;
  isNext: boolean;
  lastScore?: number;
  onStart: () => void;
  onDirect: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({
  mission: m,
  index,
  done,
  isNext,
  lastScore,
  onStart,
  onDirect,
}) => {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: index * 0.035, ease: EASE_EDITORIAL }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="glass-panel group relative flex flex-col overflow-hidden rounded-[22px] border border-white/85 bg-white/75 p-2.5 ring-1 ring-forest/[0.06] shadow-[0_6px_24px_-14px_rgba(27,59,49,0.14),0_1px_0_rgba(255,255,255,0.95)_inset] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/95 hover:ring-forest/[0.12] hover:shadow-[0_20px_44px_-18px_rgba(27,59,49,0.22)]"
    >
      {/* Subtle cursor-tracking specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.75), transparent 65%)`,
        }}
      />

      <button
        onClick={onStart}
        className="focus-ring relative overflow-hidden rounded-[15px] bg-parchment-warm text-left"
      >
        <img
          src={m.image}
          alt={m.title}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex translate-y-1.5 items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-forest opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Start warm-up
          <ArrowRight className="h-3 w-3" />
        </span>
        {done && (
          <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest/90 text-white shadow-sm backdrop-blur">
            <CheckCircle2 className="h-4 w-4" />
          </span>
        )}
      </button>

      <div className="relative z-10 flex flex-1 flex-col px-2 pb-1.5 pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-ink-subtle">
          <span className="font-mono uppercase tracking-[0.08em]">
            {m.shortTag} · {m.cefr}
          </span>
          {done ? (
            <span className="text-forest font-semibold">Done</span>
          ) : isNext ? (
            <span className="rounded-full bg-emeraldMint-soft px-2 py-0.5 text-[10px] font-semibold text-forest">
              Next
            </span>
          ) : lastScore !== undefined ? (
            <span className="font-mono text-forest">{lastScore}%</span>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3 w-3" />
              {m.duration}
            </span>
          )}
        </div>

        <h3 className="mt-1.5 font-editorial text-[19px] font-medium leading-snug text-ink transition-colors group-hover:text-forest">
          <button onClick={onStart} className="text-left">
            {m.title}
          </button>
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-forest/[0.08] pt-2.5 text-xs font-medium">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-1 text-forest transition-all duration-200 group-hover:gap-2"
          >
            {done ? 'Replay' : 'Start'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onDirect}
            className="text-ink-subtle transition-colors hover:text-ink"
          >
            Open directly
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigate,
  onRequestMission,
}) => {
  const { progress, updateMood, logoutPlayer } = useProgress();
  const [filter, setFilter] = useState<'all' | 'game' | 'exercise' | 'ai'>('all');
  const [copiedShare, setCopiedShare] = useState(false);

  const avatar = PLAYER_AVATARS.find((a) => a.id === progress.avatarId) ?? PLAYER_AVATARS[0];
  const level = getLevelInfo(progress.xp);
  const readinessHistory = progress.readinessHistory ?? [];

  const isCompleted = (route: AppRoute) => {
    if (route === 'matching') return progress.completedExercises.some((i) => i.startsWith('matching:'));
    if (route === 'quiz') return progress.completedExercises.some((i) => i.startsWith('quiz'));
    if (route === 'story') return progress.storyEndingsUnlocked.length >= 1;
    if (route === 'escape') return progress.gamesPlayed.includes('escape-library');
    if (route === 'jumanji') return progress.gamesPlayed.includes('jumanji-safari');
    if (route === 'roleplay') return progress.gamesPlayed.some((i) => i.startsWith('roleplay:'));
    if (route === 'chatbot') return progress.chatSessionsCompleted.length >= 1;
    return false;
  };

  const completedCount = MISSION_CATALOG.filter((m) => isCompleted(m.route)).length;
  const totalCount = MISSION_CATALOG.length;
  const overallPct = Math.round((completedCount / totalCount) * 100);
  const nextMission = MISSION_CATALOG.find((m) => !isCompleted(m.route)) ?? MISSION_CATALOG[0];
  const nextReadiness = readinessHistory.find((r) => r.targetRoute === nextMission.route);

  const filteredMissions =
    filter === 'all' ? MISSION_CATALOG : MISSION_CATALOG.filter((m) => m.category === filter);

  const ringR = 40;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC - (overallPct / 100) * ringC;

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl(progress);
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      window.prompt('Copy link:', shareUrl);
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip">
      {/* Restrained ambient light washes for subtle glass refraction */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 top-6 h-[440px] w-[440px] rounded-full bg-[#B5DBC8]/38 blur-[120px]" />
        <div className="absolute right-[-7rem] top-16 h-[460px] w-[460px] rounded-full bg-[#F2DFBE]/40 blur-[125px]" />
        <div className="absolute bottom-[-8rem] left-1/3 h-[380px] w-[480px] rounded-full bg-[#DCE6EC]/45 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {/* Compact Top Bar — Greeting + Actions */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold"
              style={{
                backgroundColor: avatar.bg,
                color: avatar.ring,
                borderColor: `${avatar.ring}2e`,
              }}
            >
              {avatar.emoji}
            </div>
            <div className="leading-tight">
              <h1 className="font-editorial text-2xl font-medium text-ink sm:text-[26px]">
                Welcome, {progress.displayName}
              </h1>
              <p className="font-mono text-[11px] text-ink-subtle">
                Level {level.level} · {progress.cefrLevel} · {progress.xp} XP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyShareLink}
              className="tactile-btn focus-ring rounded-full bg-forest px-4 py-2 text-xs text-white shadow-sm hover:bg-forest-light"
            >
              {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {copiedShare ? 'Copied' : 'Share progress'}
            </button>
            <button
              onClick={() => {
                if (progress.isLoggedIn) logoutPlayer();
                onNavigate('login');
              }}
              className="focus-ring rounded-full border border-forest/10 bg-white/80 px-3.5 py-2 text-xs font-medium text-ink backdrop-blur hover:bg-white"
            >
              Switch
            </button>
          </div>
        </div>

        {/* BENTO HERO ROW — Primary Action (Babbel/Brilliant pattern) + Progress Ring */}
        <div className="mb-9 grid gap-5 lg:grid-cols-12">
          {/* Left Hero: Continue Next Mission */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="group relative min-h-[230px] overflow-hidden rounded-[26px] border border-white/60 bg-forest text-white shadow-[0_18px_46px_-22px_rgba(19,42,35,0.45)] lg:col-span-8"
          >
            <img
              src={nextMission.image}
              alt={nextMission.title}
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#112620]/95 via-[#112620]/75 to-[#112620]/25" />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D7EDE2] backdrop-blur-md">
                  {completedCount === totalCount ? 'Completed path' : 'Up next'} · {nextMission.cefr} · {nextMission.duration}
                </span>
                <h2 className="mt-3 max-w-md font-editorial text-2xl font-medium leading-tight text-white sm:text-3xl">
                  {nextMission.title}
                </h2>
                <p className="mt-1.5 max-w-md text-xs text-white/75 sm:text-sm">
                  {nextReadiness
                    ? `Last warm-up: ${nextReadiness.score}% ready.`
                    : nextMission.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onRequestMission(nextMission.route)}
                  className="tactile-btn rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:bg-[#ECF3EF]"
                >
                  {completedCount === totalCount ? 'Play again' : 'Continue'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate(nextMission.route)}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur transition hover:bg-white/20"
                >
                  Skip warm-up
                </button>
              </div>
            </div>
          </motion.section>

          {/* Right Bento: Progress Ring + Daily Comfort */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_EDITORIAL }}
            className="glass-panel flex flex-col justify-between rounded-[26px] border border-white/85 bg-white/75 p-6 ring-1 ring-forest/[0.06] shadow-[0_12px_36px_-18px_rgba(27,59,49,0.16),0_1px_0_rgba(255,255,255,0.95)_inset] backdrop-blur-xl lg:col-span-4"
          >
            <div className="flex items-center gap-5">
              {/* SVG Circular Progress Ring */}
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={ringR}
                    fill="none"
                    stroke="rgba(27,59,49,0.09)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r={ringR}
                    fill="none"
                    stroke="#1B3B31"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    initial={{ strokeDashoffset: ringC }}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="font-mono text-lg font-semibold text-ink">{overallPct}%</div>
                  <div className="text-[9px] font-medium uppercase tracking-wider text-ink-subtle">
                    Done
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-ink-subtle">Path progress</div>
                <div className="mt-0.5 font-editorial text-2xl font-medium text-ink">
                  {completedCount} of {totalCount}
                </div>
                <div className="mt-1 font-mono text-[11px] text-forest">
                  {progress.streakDays}-day streak · {progress.badgesUnlocked.length} badges
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-forest/[0.08] pt-4">
              <div className="mb-2 flex items-center justify-between text-[11px] font-medium">
                <span className="text-ink-subtle">Speaking comfort</span>
                <span className="text-forest">
                  {MOOD_OPTIONS.find((m) => m.level === (progress.moodLevel ?? 3))?.label}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {MOOD_OPTIONS.map((m) => (
                  <button
                    key={m.level}
                    onClick={() => updateMood(m.level)}
                    title={m.label}
                    className={`rounded-lg border py-1.5 font-mono text-xs font-medium transition-all ${
                      (progress.moodLevel ?? 3) === m.level
                        ? 'border-forest bg-forest text-white shadow-sm'
                        : 'border-forest/10 bg-white/70 text-ink-muted hover:bg-white'
                    }`}
                  >
                    {m.level}
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Section Header + Floating Frosted Filter Capsule */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-xl font-medium text-ink sm:text-2xl">
            All activities
          </h2>

          <div className="glass-panel inline-flex rounded-full border border-white/85 bg-white/70 p-1 ring-1 ring-forest/[0.06] shadow-[0_4px_18px_-10px_rgba(27,59,49,0.12)] backdrop-blur-xl">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'game', label: 'Games' },
                { id: 'exercise', label: 'Exercises' },
                { id: 'ai', label: 'AI Coach' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lounge-filter-glass"
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 -z-0 rounded-full bg-forest shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured 3-Column Bento Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMissions.map((m, idx) => {
            const done = isCompleted(m.route);
            const lastCheck = readinessHistory.find((r) => r.targetRoute === m.route);
            return (
              <MissionCard
                key={m.route}
                mission={m}
                index={idx}
                done={done}
                isNext={!done && m.route === nextMission.route}
                lastScore={lastCheck?.score}
                onStart={() => onRequestMission(m.route)}
                onDirect={() => onNavigate(m.route)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
