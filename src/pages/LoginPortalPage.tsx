import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AppRoute, CEFRLevel } from '../types';
import { MOOD_OPTIONS, PLAYER_AVATARS } from '../data/readinessData';
import { useProgress } from '../context/ProgressContext';
import { EASE_EDITORIAL } from '../components/Motion';

interface LoginPortalPageProps {
  onNavigate: (r: AppRoute) => void;
}

export const LoginPortalPage: React.FC<LoginPortalPageProps> = ({ onNavigate }) => {
  const { progress, loginPlayer, switchProfile } = useProgress();
  const [role, setRole] = useState<'student' | 'teacher'>(progress.role ?? 'student');
  const [displayName, setDisplayName] = useState('');
  const [avatarId, setAvatarId] = useState(progress.avatarId ?? 'beret');
  const [grade, setGrade] = useState<number>(progress.grade ?? 7);
  const [cefrLevel, setCefrLevel] = useState<CEFRLevel>(progress.cefrLevel);
  const [moodLevel, setMoodLevel] = useState(progress.moodLevel ?? 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginPlayer({
      displayName: displayName.trim() || (role === 'teacher' ? 'Teacher' : 'Player'),
      avatarId,
      grade,
      classCode: '',
      cefrLevel,
      role,
      dailyGoalMinutes: 15,
      moodLevel,
    });
    onNavigate(role === 'teacher' ? 'teacher' : 'dashboard');
  };

  const handleQuickProfile = (id: string) => {
    switchProfile(id);
    onNavigate('dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-4xl items-center px-5 py-8 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
        className="grid w-full overflow-hidden rounded-3xl border border-parchment-border bg-white shadow-paper md:grid-cols-12"
      >
        {/* Left: Saved Profiles */}
        <div className="flex flex-col justify-between bg-forest p-7 text-parchment md:col-span-5">
          <div>
            <h1 className="font-editorial text-3xl font-medium text-white">Sign in</h1>
            <p className="mt-2 text-xs text-parchment/70">Saved in your browser.</p>
          </div>

          <div className="mt-8 space-y-2">
            {(progress.savedProfiles ?? []).slice(0, 3).map((sp) => {
              const av = PLAYER_AVATARS.find((a) => a.id === sp.avatarId) ?? PLAYER_AVATARS[0];
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => handleQuickProfile(sp.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left transition hover:bg-white/15"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold"
                      style={{ backgroundColor: av.bg, color: av.ring }}
                    >
                      {av.emoji}
                    </span>
                    <div className="leading-tight">
                      <div className="text-sm font-medium text-white">{sp.displayName}</div>
                      <div className="font-mono text-[10px] text-parchment/65">
                        G{sp.grade} · {sp.cefrLevel}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-parchment/60" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Simple Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8 md:col-span-7">
          <div className="inline-flex rounded-full border border-parchment-border bg-parchment-warm p-1 text-xs font-medium">
            {(['student', 'teacher'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-full px-4 py-1.5 capitalize transition ${
                  role === r ? 'bg-white text-ink shadow-sm' : 'text-ink-muted'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Name</label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 text-sm text-ink outline-none focus:border-forest focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-6 gap-2">
            {PLAYER_AVATARS.map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setAvatarId(av.id)}
                className={`flex flex-col items-center rounded-xl border py-2 transition ${
                  avatarId === av.id
                    ? 'border-forest bg-emeraldMint-soft'
                    : 'border-parchment-border bg-white hover:border-forest/30'
                }`}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold"
                  style={{ backgroundColor: av.bg, color: av.ring }}
                >
                  {av.emoji}
                </span>
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-muted">Grade</label>
              <div className="flex gap-1">
                {[5, 6, 7, 8, 9].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-medium ${
                      grade === g
                        ? 'border-forest bg-forest text-white'
                        : 'border-parchment-border bg-white text-ink-muted'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink-muted">Level</label>
              <div className="flex gap-1">
                {(['A1', 'A2', 'B1'] as CEFRLevel[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setCefrLevel(l)}
                    className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-medium ${
                      cefrLevel === l
                        ? 'border-forest bg-forest text-white'
                        : 'border-parchment-border bg-white text-ink-muted'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-ink-muted">Comfort today</span>
              <span className="text-forest">
                {MOOD_OPTIONS.find((m) => m.level === moodLevel)?.label}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m.level}
                  type="button"
                  onClick={() => setMoodLevel(m.level)}
                  className={`rounded-lg border py-1.5 font-mono text-xs font-semibold ${
                    moodLevel === m.level
                      ? 'border-forest bg-emeraldMint-soft text-forest'
                      : 'border-parchment-border bg-white text-ink-muted'
                  }`}
                >
                  {m.level}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => handleQuickProfile('preset-anna')}
              className="text-xs text-ink-muted hover:text-ink hover:underline"
            >
              Demo account
            </button>
            <button
              type="submit"
              className="tactile-btn rounded-full bg-forest px-6 py-2.5 text-sm text-white hover:bg-forest-light"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
