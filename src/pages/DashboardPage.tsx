import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { MISSION_CATALOG, MOOD_OPTIONS, MissionCatalogItem, PLAYER_AVATARS } from '../data/readinessData';
import { buildShareUrl } from '../utils/shareLink';
import { EASE_EDITORIAL } from '../components/Motion';

interface DashboardPageProps {
  onNavigate: (r: AppRoute) => void;
  onRequestMission: (route: AppRoute) => void;
}

interface GlassMissionCardProps {
  mission: MissionCatalogItem;
  index: number;
  done: boolean;
  lastScore?: number;
  onStart: () => void;
  onDirect: () => void;
}

const GlassMissionCard: React.FC<GlassMissionCardProps> = ({
  mission: m,
  index,
  done,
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
      transition={{ duration: 0.38, delay: index * 0.04, ease: EASE_EDITORIAL }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/55 p-3 shadow-[0_8px_32px_-14px_rgba(27,59,49,0.14),0_1px_0_0_rgba(255,255,255,0.9)_inset] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white hover:bg-white/75 hover:shadow-[0_22px_48px_-18px_rgba(27,59,49,0.24),0_1px_0_0_rgba(255,255,255,1)_inset]"
    >
      {/* Pointer-tracking soft light glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.5rem] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.68), transparent 65%)`,
        }}
      />

      {/* Image Frame */}
      <button
        onClick={onStart}
        className="focus-ring relative overflow-hidden rounded-[1.1rem] bg-parchment-warm/70 text-left"
      >
        <img
          src={m.image}
          alt={m.title}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {/* Soft gradient vignette & floating translucent pill on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/60 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-forest opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          Start warm-up
          <ArrowRight className="h-3 w-3" />
        </span>
      </button>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col px-2 pb-1.5 pt-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
          <span>
            {m.shortTag} · {m.cefr}
          </span>
          {done ? (
            <span className="rounded-full bg-forest/10 px-2 py-0.5 text-forest">Done</span>
          ) : lastScore !== undefined ? (
            <span className="rounded-full bg-emeraldMint-soft/90 px-2 py-0.5 text-forest">
              {lastScore}%
            </span>
          ) : (
            <span>{m.duration}</span>
          )}
        </div>

        <h2 className="mt-1.5 font-editorial text-xl font-medium text-ink transition-colors duration-200 group-hover:text-forest">
          <button onClick={onStart} className="text-left">
            {m.title}
          </button>
        </h2>

        <div className="mt-auto flex items-center justify-between border-t border-forest/10 pt-3 mt-4 text-xs font-medium">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-1 text-forest transition-all duration-200 group-hover:gap-2"
          >
            Start
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={onDirect}
            className="text-ink-subtle transition-colors hover:text-ink"
          >
            Skip warm-up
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
  const filteredMissions =
    filter === 'all' ? MISSION_CATALOG : MISSION_CATALOG.filter((m) => m.category === filter);
  const readinessHistory = progress.readinessHistory ?? [];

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

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip">
      {/* Soft ambient frosted-backdrop mesh so transparency glows naturally */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#B5DBC8]/45 blur-[110px]" />
        <div className="absolute right-[-6rem] top-24 h-[460px] w-[460px] rounded-full bg-[#F5D8A8]/45 blur-[120px]" />
        <div className="absolute bottom-[-8rem] left-1/3 h-[420px] w-[480px] rounded-full bg-[#D8E5EA]/55 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-11">
        {/* Frosted Glass Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="flex flex-col justify-between gap-5 rounded-[1.5rem] border border-white/80 bg-white/55 px-5 py-4 shadow-[0_8px_32px_-16px_rgba(27,59,49,0.12),0_1px_0_0_rgba(255,255,255,0.9)_inset] backdrop-blur-xl sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold shadow-sm backdrop-blur"
              style={{
                backgroundColor: `${avatar.bg}CC`,
                color: avatar.ring,
                borderColor: `${avatar.ring}33`,
              }}
            >
              {avatar.emoji}
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-medium text-ink sm:text-[28px]">
                Hi, {progress.displayName}
              </h1>
              <p className="font-mono text-[11px] text-ink-muted">
                {progress.cefrLevel} · {progress.xp} XP · {progress.badgesUnlocked.length} badges
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-1 flex items-center gap-1 rounded-full border border-white/80 bg-white/50 p-1 backdrop-blur-md">
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m.level}
                  onClick={() => updateMood(m.level)}
                  title={m.label}
                  className={`h-7 w-7 rounded-full font-mono text-[11px] font-medium transition-all duration-200 ${
                    (progress.moodLevel ?? 3) === m.level
                      ? 'scale-105 bg-forest text-white shadow-sm'
                      : 'text-ink-subtle hover:bg-white/80 hover:text-ink'
                  }`}
                >
                  {m.level}
                </button>
              ))}
            </div>
            <button
              onClick={handleCopyShareLink}
              className="tactile-btn rounded-full bg-forest/95 px-4 py-2 text-xs text-white shadow-sm backdrop-blur hover:bg-forest"
            >
              {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {copiedShare ? 'Copied' : 'Share'}
            </button>
            <button
              onClick={() => {
                if (progress.isLoggedIn) logoutPlayer();
                onNavigate('login');
              }}
              className="rounded-full border border-white/80 bg-white/60 px-3.5 py-2 text-xs font-medium text-ink backdrop-blur-md transition hover:bg-white/90"
            >
              Switch
            </button>
          </div>
        </motion.div>

        {/* Translucent Pill Filter Bar */}
        <div className="mb-8 mt-7 inline-flex rounded-full border border-white/80 bg-white/50 p-1 shadow-[0_4px_20px_-10px_rgba(27,59,49,0.12)] backdrop-blur-xl">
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
                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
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

        {/* Frosted Glass Hover Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMissions.map((m, idx) => {
            const lastCheck = readinessHistory.find((r) => r.targetRoute === m.route);
            return (
              <GlassMissionCard
                key={m.route}
                mission={m}
                index={idx}
                done={isCompleted(m.route)}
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
