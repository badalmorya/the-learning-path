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
  const [classCode, setClassCode] = useState('');
  const [cefrLevel, setCefrLevel] = useState<CEFRLevel>(progress.cefrLevel);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(progress.dailyGoalMinutes ?? 15);
  const [moodLevel, setMoodLevel] = useState(progress.moodLevel ?? 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginPlayer({
      displayName: displayName.trim() || (role === 'teacher' ? 'Ms. Taylor' : 'Explorer'),
      avatarId,
      grade,
      classCode,
      cefrLevel,
      role,
      dailyGoalMinutes,
      moodLevel,
    });
    onNavigate(role === 'teacher' ? 'teacher' : 'dashboard');
  };

  const handleQuickProfile = (id: string) => {
    switchProfile(id);
    onNavigate('dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-5 py-8 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="grid w-full overflow-hidden rounded-3xl border border-parchment-border bg-white shadow-paper lg:grid-cols-12"
      >
        {/* Left Calm Editorial Column */}
        <div className="flex flex-col justify-between bg-forest p-7 text-parchment sm:p-8 lg:col-span-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-parchment/65">
              Student &amp; Teacher Entry
            </p>
            <h1 className="mt-2 font-editorial text-3xl font-medium leading-tight text-white">
              Sign in to the speaking lounge.
            </h1>
            <p className="mt-3 text-[13px] leading-relaxed text-parchment/75">
              Profiles are stored locally in this browser — no password is required. Pick a game
              next, and our readiness check will warm you up before you begin.
            </p>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment/60">
              Saved profiles
            </p>
            <div className="space-y-2">
              {(progress.savedProfiles ?? []).slice(0, 3).map((sp) => {
                const av = PLAYER_AVATARS.find((a) => a.id === sp.avatarId) ?? PLAYER_AVATARS[0];
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => handleQuickProfile(sp.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left transition hover:bg-white/12"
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
                          Grade {sp.grade} · {sp.cefrLevel} · {sp.xp} XP
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-parchment/60" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
        >
          <div className="space-y-4">
            {/* Role Selector */}
            <div className="inline-flex rounded-full border border-parchment-border bg-parchment-warm p-1 text-xs font-medium">
              {(['student', 'teacher'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-full px-4 py-1.5 capitalize transition ${
                    role === r ? 'bg-white text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {r === 'teacher' ? 'Teacher / Reviewer' : 'Student'}
                </button>
              ))}
            </div>

            {/* Name & Class */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-muted">Name</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={role === 'teacher' ? 'e.g., Prof. Smirnova' : 'e.g., Maya'}
                  className="w-full rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-forest focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-muted">
                  Group code <span className="text-ink-subtle">(optional)</span>
                </label>
                <input
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="ENG-7B"
                  className="w-full rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 font-mono text-sm text-ink outline-none transition focus:border-forest focus:bg-white"
                />
              </div>
            </div>

            {/* Minimal Monogram Avatar Picker */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-muted">Profile badge</label>
              <div className="grid grid-cols-6 gap-2">
                {PLAYER_AVATARS.map((av) => {
                  const active = avatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setAvatarId(av.id)}
                      className={`flex flex-col items-center rounded-xl border py-2 transition ${
                        active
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
                      <span className="mt-1 text-[10px] font-medium text-ink">{av.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grade, Level, Daily Goal */}
            <div className="grid gap-3.5 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-muted">Grade</label>
                <div className="flex gap-1">
                  {[5, 6, 7, 8, 9].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-medium transition ${
                        grade === g
                          ? 'border-forest bg-forest text-white'
                          : 'border-parchment-border bg-white text-ink-muted hover:text-ink'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink-muted">CEFR level</label>
                <div className="flex gap-1">
                  {(['A1', 'A2', 'B1'] as CEFRLevel[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setCefrLevel(l)}
                      className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-medium transition ${
                        cefrLevel === l
                          ? 'border-forest bg-forest text-white'
                          : 'border-parchment-border bg-white text-ink-muted hover:text-ink'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink-muted">Daily target</label>
                <div className="flex gap-1">
                  {[10, 15, 20].map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => setDailyGoalMinutes(min)}
                      className={`flex-1 rounded-lg border py-1.5 font-mono text-xs font-medium transition ${
                        dailyGoalMinutes === min
                          ? 'border-forest bg-emeraldMint-soft text-forest'
                          : 'border-parchment-border bg-white text-ink-muted hover:text-ink'
                      }`}
                    >
                      {min}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Clean 1–5 Confidence Scale */}
            <div className="border-t border-parchment-border pt-3.5">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-ink-muted">Speaking comfort today</span>
                <span className="text-forest">
                  {MOOD_OPTIONS.find((m) => m.level === moodLevel)?.hint}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {MOOD_OPTIONS.map((m) => (
                  <button
                    key={m.level}
                    type="button"
                    onClick={() => setMoodLevel(m.level)}
                    className={`rounded-xl border py-2 text-center transition ${
                      moodLevel === m.level
                        ? 'border-forest bg-emeraldMint-soft text-forest'
                        : 'border-parchment-border bg-white text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-mono text-xs font-semibold">{m.level}</div>
                    <div className="hidden text-[10px] sm:block">{m.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-parchment-border pt-4">
            <button
              type="button"
              onClick={() => handleQuickProfile('preset-anna')}
              className="text-xs font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Continue with demo profile
            </button>
            <button
              type="submit"
              className="tactile-btn focus-ring rounded-full bg-forest px-6 py-2.5 text-sm text-white hover:bg-forest-light"
            >
              {role === 'teacher' ? 'Open research hub' : 'Enter lounge'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
