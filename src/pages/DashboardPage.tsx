import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { BADGES, getLevelInfo } from '../data/geniallyLinks';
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
  const { progress, updateMood, logoutPlayer, resetProgress } = useProgress();
  const [filter, setFilter] = useState<'all' | 'game' | 'exercise' | 'ai'>('all');
  const [copiedShare, setCopiedShare] = useState(false);

  const level = getLevelInfo(progress.xp);
  const avatar = PLAYER_AVATARS.find((a) => a.id === progress.avatarId) ?? PLAYER_AVATARS[0];
  const filteredMissions =
    filter === 'all' ? MISSION_CATALOG : MISSION_CATALOG.filter((m) => m.category === filter);
  const readinessHistory = progress.readinessHistory ?? [];

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl(progress);
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      window.prompt('Copy this shareable progress link:', shareUrl);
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
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      {/* Quiet Editorial Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-parchment-border pb-8 md:flex-row md:items-end">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-mono text-base font-semibold"
            style={{ backgroundColor: avatar.bg, color: avatar.ring, borderColor: `${avatar.ring}33` }}
          >
            {avatar.emoji}
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              Grade {progress.grade ?? 7} · CEFR {progress.cefrLevel} · Level {level.level}
            </p>
            <h1 className="font-editorial text-3xl font-medium text-ink sm:text-4xl">
              Welcome, {progress.displayName}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyShareLink}
            className="tactile-btn focus-ring rounded-full bg-forest px-4 py-2 text-xs text-white hover:bg-forest-light"
          >
            {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            {copiedShare ? 'Link copied' : 'Share progress'}
          </button>
          <button
            onClick={() => onNavigate('login')}
            className="focus-ring rounded-full border border-parchment-border bg-white px-4 py-2 text-xs font-medium text-ink hover:border-forest/30"
          >
            Switch profile
          </button>
          {progress.isLoggedIn && (
            <button
              onClick={() => {
                logoutPlayer();
                onNavigate('login');
              }}
              className="focus-ring rounded-full px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink"
            >
              Sign out
            </button>
          )}
        </div>
      </div>

      {/* Minimal Metrics Strip */}
      <div className="grid gap-6 border-b border-parchment-border py-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs text-ink-subtle">Experience</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink">{progress.xp} XP</p>
          <div className="mt-2 h-1 w-full max-w-[160px] overflow-hidden rounded-full bg-parchment-warm">
            <div
              className="h-full rounded-full bg-forest transition-all duration-500"
              style={{ width: `${level.progressPct}%` }}
            />
          </div>
        </div>

        <div>
          <p className="text-xs text-ink-subtle">Daily goal</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink">
            {progress.minutesPracticedToday}
            <span className="text-sm font-normal text-ink-subtle">/{progress.dailyGoalMinutes} min</span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">{progress.streakDays}-day streak</p>
        </div>

        <div>
          <p className="text-xs text-ink-subtle">Readiness checks</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink">
            {readinessHistory[0] ? `${readinessHistory[0].score}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {readinessHistory.length} completed
          </p>
        </div>

        <div>
          <p className="text-xs text-ink-subtle">Speaking comfort today</p>
          <div className="mt-2 flex items-center gap-1.5">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.level}
                onClick={() => updateMood(m.level)}
                title={m.label}
                className={`h-8 w-8 rounded-full border font-mono text-xs font-medium transition ${
                  (progress.moodLevel ?? 3) === m.level
                    ? 'border-forest bg-forest text-white'
                    : 'border-parchment-border bg-white text-ink-muted hover:border-forest/40'
                }`}
              >
                {m.level}
              </button>
            ))}
          </div>
          <p className="mt-1 text-[11px] text-ink-muted">
            {MOOD_OPTIONS.find((m) => m.level === (progress.moodLevel ?? 3))?.label}
          </p>
        </div>
      </div>

      {/* Filter Tabs with Sliding Underline */}
      <div className="mb-8 mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-ink">Select an activity</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Each activity begins with a brief readiness check to help you warm up before speaking.
          </p>
        </div>

        <div className="flex gap-5 border-b border-parchment-border text-sm">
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
      </div>

      {/* Calm, Uniform 3-Column Editorial Grid */}
      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMissions.map((m, idx) => {
          const done = isCompleted(m.route);
          const lastCheck = readinessHistory.find((r) => r.targetRoute === m.route);
          return (
            <motion.article
              key={m.route}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_EDITORIAL }}
              className="group flex flex-col"
            >
              <button
                onClick={() => onRequestMission(m.route)}
                className="focus-ring overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm text-left"
              >
                <img
                  src={m.image}
                  alt={m.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="mt-3.5 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                <span>
                  {m.shortTag} · {m.cefr} · {m.duration}
                </span>
                {done && <span className="text-forest">Completed</span>}
              </div>

              <h3 className="mt-1.5 font-editorial text-xl font-medium text-ink">
                <button
                  onClick={() => onRequestMission(m.route)}
                  className="text-left transition-colors hover:text-forest"
                >
                  {m.title}
                </button>
              </h3>

              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-muted">{m.description}</p>

              <div className="mt-4 flex items-center justify-between border-t border-parchment-border pt-3 text-xs font-medium">
                <button
                  onClick={() => onRequestMission(m.route)}
                  className="inline-flex items-center gap-1.5 text-forest transition hover:gap-2.5"
                >
                  {lastCheck ? `Start (${lastCheck.score}% ready)` : 'Check readiness & start'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onNavigate(m.route)}
                  className="text-ink-subtle hover:text-ink"
                >
                  Open directly
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Quiet Footer Summary */}
      <div className="mt-14 grid gap-8 border-t border-parchment-border pt-10 lg:grid-cols-2">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-xl font-medium text-ink">
              Badges earned ({progress.badgesUnlocked.length}/{BADGES.length})
            </h3>
            <button
              onClick={resetProgress}
              className="text-xs text-ink-subtle underline-offset-4 hover:text-ink hover:underline"
            >
              Reset local progress
            </button>
          </div>
          {progress.badgesUnlocked.length === 0 ? (
            <p className="mt-2 text-sm text-ink-muted">
              Complete any speaking activity to unlock your first badge.
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {progress.badgesUnlocked.map((id) => {
                const def = BADGES.find((b) => b.id === id);
                if (!def) return null;
                return (
                  <span
                    key={id}
                    className="rounded-full border border-parchment-border bg-white px-3 py-1 text-xs font-medium text-ink"
                  >
                    {def.title}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-xl font-medium text-ink">Recent scores</h3>
            <button
              onClick={() => onNavigate('teacher')}
              className="text-xs font-medium text-forest hover:underline"
            >
              View research hub →
            </button>
          </div>
          {progress.speakingHistory.length === 0 ? (
            <p className="mt-2 text-sm text-ink-muted">
              Your Cambridge-aligned speaking bands will appear here after your first session.
            </p>
          ) : (
            <div className="mt-3 divide-y divide-parchment-border border-y border-parchment-border">
              {progress.speakingHistory.slice(0, 3).map((rec) => {
                const avg = (
                  (rec.vocabulary + rec.grammar + rec.pronunciation + rec.interaction) /
                  4
                ).toFixed(1);
                return (
                  <div key={rec.id} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="truncate font-medium text-ink">{rec.title}</span>
                    <span className="font-mono text-xs text-forest">{avg} / 5.0</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
