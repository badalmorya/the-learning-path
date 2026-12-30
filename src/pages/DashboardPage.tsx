import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { MISSION_CATALOG, MOOD_OPTIONS, PLAYER_AVATARS } from '../data/readinessData';
import { buildShareUrl } from '../utils/shareLink';
import { EASE_EDITORIAL } from '../components/Motion';

interface DashboardPageProps {
  onNavigate: (r: AppRoute) => void;
  onRequestMission: (route: AppRoute) => void;
}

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
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      {/* Compact Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-parchment-border pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold"
            style={{ backgroundColor: avatar.bg, color: avatar.ring, borderColor: `${avatar.ring}33` }}
          >
            {avatar.emoji}
          </div>
          <div>
            <h1 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Hi, {progress.displayName}
            </h1>
            <p className="font-mono text-[11px] text-ink-subtle">
              {progress.cefrLevel} · {progress.xp} XP · {progress.badgesUnlocked.length} badges
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-2 flex items-center gap-1">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.level}
                onClick={() => updateMood(m.level)}
                title={m.label}
                className={`h-7 w-7 rounded-full border font-mono text-[11px] font-medium transition ${
                  (progress.moodLevel ?? 3) === m.level
                    ? 'border-forest bg-forest text-white'
                    : 'border-parchment-border bg-white text-ink-subtle hover:border-forest/40'
                }`}
              >
                {m.level}
              </button>
            ))}
          </div>
          <button
            onClick={handleCopyShareLink}
            className="tactile-btn rounded-full bg-forest px-4 py-2 text-xs text-white hover:bg-forest-light"
          >
            {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            {copiedShare ? 'Copied' : 'Share'}
          </button>
          <button
            onClick={() => {
              if (progress.isLoggedIn) logoutPlayer();
              onNavigate('login');
            }}
            className="rounded-full border border-parchment-border bg-white px-3.5 py-2 text-xs font-medium text-ink hover:border-forest/30"
          >
            Switch
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-8 mt-8 flex gap-6 border-b border-parchment-border text-sm">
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
              className={`relative whitespace-nowrap pb-2.5 font-medium transition-colors ${
                active ? 'text-forest' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
              {active && (
                <motion.span
                  layoutId="lounge-filter-line"
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-forest"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Clean Minimal Grid */}
      <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMissions.map((m, idx) => {
          const done = isCompleted(m.route);
          const lastCheck = readinessHistory.find((r) => r.targetRoute === m.route);
          return (
            <motion.article
              key={m.route}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE_EDITORIAL }}
              className="group flex flex-col"
            >
              <button
                onClick={() => onRequestMission(m.route)}
                className="focus-ring overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm"
              >
                <img
                  src={m.image}
                  alt={m.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                <span>
                  {m.shortTag} · {m.cefr}
                </span>
                {done ? (
                  <span className="text-forest">Done</span>
                ) : lastCheck ? (
                  <span>{lastCheck.score}%</span>
                ) : (
                  <span>{m.duration}</span>
                )}
              </div>

              <h2 className="mt-1 font-editorial text-xl font-medium text-ink">
                <button
                  onClick={() => onRequestMission(m.route)}
                  className="text-left hover:text-forest"
                >
                  {m.title}
                </button>
              </h2>

              <div className="mt-3 flex items-center justify-between border-t border-parchment-border pt-2.5 text-xs font-medium">
                <button
                  onClick={() => onRequestMission(m.route)}
                  className="inline-flex items-center gap-1 text-forest hover:gap-2 transition-all"
                >
                  Start <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onNavigate(m.route)}
                  className="text-ink-subtle hover:text-ink"
                >
                  Skip warm-up
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
