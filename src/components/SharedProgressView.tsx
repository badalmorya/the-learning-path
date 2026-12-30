import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  Compass,
  Flame,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SharedSnapshot } from '../utils/shareLink';
import { BADGES, getLevelInfo } from '../data/geniallyLinks';
import { PLAYER_AVATARS } from '../data/readinessData';

interface SharedProgressViewProps {
  snapshot: SharedSnapshot;
  onEnterApp: () => void;
}

export const SharedProgressView: React.FC<SharedProgressViewProps> = ({
  snapshot,
  onEnterApp,
}) => {
  const avatar = PLAYER_AVATARS.find((a) => a.id === snapshot.a) ?? PLAYER_AVATARS[0];
  const level = getLevelInfo(snapshot.x);

  const avgScores = ['vocabulary', 'grammar', 'pronunciation', 'interaction'].map((k) => {
    const key = k as 'vocabulary' | 'grammar' | 'pronunciation' | 'interaction';
    const val =
      snapshot.sp.length > 0
        ? snapshot.sp.reduce((sum, r) => sum + r[key], 0) / snapshot.sp.length
        : 0;
    return {
      skill: k === 'interaction' ? 'Interaction' : k.charAt(0).toUpperCase() + k.slice(1),
      score: Math.round(val * 10) / 10,
      fullMark: 5,
    };
  });

  const hasScores = snapshot.sp.length > 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emeraldMint-deep/30 bg-emeraldMint-soft px-4 py-3 text-xs font-bold text-forest">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emeraldMint-deep" />
          Read-Only Shared Progress Snapshot {snapshot.at ? `· ${snapshot.at}` : ''}
        </span>
        <button
          onClick={onEnterApp}
          className="inline-flex items-center gap-1 rounded-full bg-forest px-3.5 py-1.5 text-xs font-bold text-emeraldMint hover:bg-forest-light"
        >
          <X className="h-3.5 w-3.5" />
          Open Full Platform
        </button>
      </div>

      {/* Hero Summary */}
      <div className="dot-grid-teal rounded-[2.25rem] p-6 text-parchment shadow-tactile-dark sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-4">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border-4 text-4xl shadow-lg"
                style={{ backgroundColor: avatar.bg, borderColor: avatar.ring }}
              >
                {avatar.emoji}
              </div>
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="pill-badge bg-emeraldMint/20 text-emeraldMint">
                    Level {level.level} · {level.title}
                  </span>
                  <span className="pill-badge bg-white/10 text-parchment">
                    Grade {snapshot.g} · CEFR {snapshot.c}
                  </span>
                </div>
                <h1 className="font-editorial text-3xl font-bold sm:text-4xl">
                  {snapshot.n}&apos;s Speaking Path
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-parchment/70">
                  <span>Total XP</span>
                  <Sparkles className="h-3.5 w-3.5 text-emeraldMint" />
                </div>
                <div className="mt-1 font-mono text-xl font-bold text-emeraldMint">{snapshot.x}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-parchment/70">
                  <span>Streak</span>
                  <Flame className="h-3.5 w-3.5 text-storyAmber" />
                </div>
                <div className="mt-1 font-mono text-xl font-bold">{snapshot.s} days</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-parchment/70">
                  <span>Badges</span>
                  <Award className="h-3.5 w-3.5 text-emeraldMint" />
                </div>
                <div className="mt-1 font-mono text-xl font-bold">
                  {snapshot.b.length}/{BADGES.length}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-parchment/70">
                  <span>AI Chats</span>
                  <Compass className="h-3.5 w-3.5 text-skyTeal" />
                </div>
                <div className="mt-1 font-mono text-xl font-bold">{snapshot.ch}/7</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 text-xs text-parchment/80">
              <span className="rounded-full bg-white/10 px-3 py-1">
                Exercises completed: <strong>{snapshot.ex}</strong>
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Story endings: <strong>{snapshot.st.length}/4</strong>
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Games played: <strong>{snapshot.gm}</strong>
              </span>
            </div>
          </div>

          <div className="h-64 rounded-3xl border border-white/10 bg-white/5 p-2 lg:col-span-5">
            {hasScores ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={avgScores}>
                  <PolarGrid stroke="rgba(255,255,255,0.2)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: '#FBF7EE', fontSize: 12, fontWeight: 600 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 5]}
                    tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 10 }}
                  />
                  <Radar
                    dataKey="score"
                    stroke="#3AE08F"
                    fill="#3AE08F"
                    fillOpacity={0.38}
                    strokeWidth={2.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-4 text-center text-xs text-parchment/70">
                <Sparkles className="mb-2 h-6 w-6 text-emeraldMint" />
                No graded speaking sessions attached to this snapshot yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="paper-surface rounded-3xl p-6">
          <h2 className="mb-3 font-editorial text-xl font-bold text-forest">
            Earned Badges ({snapshot.b.length})
          </h2>
          {snapshot.b.length === 0 ? (
            <p className="text-xs text-ink-muted">Just getting started on English Practice Website!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {snapshot.b.map((id) => {
                const def = BADGES.find((b) => b.id === id);
                if (!def) return null;
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emeraldMint-soft px-3 py-1.5 text-xs font-bold text-forest"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emeraldMint-deep" />
                    {def.title}
                  </span>
                );
              })}
            </div>
          )}

          {snapshot.rd.length > 0 && (
            <div className="mt-6 border-t border-parchment-border pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-forest">
                Recent AI Readiness Checks
              </h3>
              <div className="space-y-2">
                {snapshot.rd.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl bg-parchment-warm px-3.5 py-2 text-xs"
                  >
                    <span className="font-bold text-forest">{r.t}</span>
                    <span className="font-mono font-bold text-emeraldMint-deep">
                      {r.s}% ({r.v})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="paper-surface rounded-3xl p-6">
          <h2 className="mb-3 font-editorial text-xl font-bold text-forest">
            Recent Speaking Rubric Scores
          </h2>
          {snapshot.sp.length === 0 ? (
            <p className="text-xs text-ink-muted">No speaking sessions recorded yet.</p>
          ) : (
            <div className="space-y-2.5">
              {snapshot.sp.map((r, i) => {
                const avg = ((r.vocabulary + r.grammar + r.pronunciation + r.interaction) / 4).toFixed(1);
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-2xl border border-parchment-border bg-parchment px-4 py-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-forest">{r.title}</div>
                      <div className="font-mono text-[10px] uppercase text-ink-subtle">
                        {r.source} · {r.level} · V:{r.vocabulary} G:{r.grammar} P:{r.pronunciation} I:{r.interaction}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emeraldMint-soft px-2.5 py-1 font-mono font-bold text-forest">
                      {avg}/5
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onEnterApp}
          className="tactile-btn rounded-2xl bg-forest px-7 py-3.5 text-sm text-emeraldMint shadow-btn-forest hover:bg-forest-light"
        >
          Try English Practice Website Yourself
        </button>
      </div>
    </div>
  );
};
