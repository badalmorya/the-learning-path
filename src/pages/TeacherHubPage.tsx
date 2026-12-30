import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  BookOpen,
  Download,
  ExternalLink,
  GraduationCap,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { BIBLIOGRAPHY, CEFR_FGOS_MATRIX, SAMPLE_COHORT_DATA, SDT_MAPPING } from '../data/researchData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';

export const TeacherHubPage: React.FC = () => {
  const { progress } = useProgress();
  const [dataMode, setDataMode] = useState<'cohort' | 'live'>('cohort');

  const liveBars = ['vocabulary', 'grammar', 'pronunciation', 'interaction'].map((key) => {
    const k = key as 'vocabulary' | 'grammar' | 'pronunciation' | 'interaction';
    const avg =
      progress.speakingHistory.length > 0
        ? progress.speakingHistory.reduce((s, r) => s + r[k], 0) / progress.speakingHistory.length
        : 0;
    return {
      band: key === 'pronunciation' ? 'Pronunc.' : key.charAt(0).toUpperCase() + key.slice(1),
      score: Math.round(avg * 10) / 10,
      benchmark: 3.0,
    };
  });

  const exportThesisPack = () => {
    const pack = {
      project: 'English Practice Website — Final-Year University Showcase',
      theme: 'Teaching Speaking Skills to Schoolchildren Through Digital Gamified Tools (Grades 5–9, EFL)',
      exportedAt: new Date().toISOString(),
      learnerSnapshot: progress,
      geniallyRegistry: GENIALLY_RESOURCES,
      cefrAlignment: CEFR_FGOS_MATRIX,
      sdtMapping: SDT_MAPPING,
      bibliography: BIBLIOGRAPHY,
    };
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-learning-path-thesis-pack.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="dot-grid-teal mb-8 rounded-[2rem] p-6 text-parchment shadow-tactile-dark sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="pill-badge mb-2 bg-emeraldMint/20 text-emeraldMint">
              <GraduationCap className="h-3.5 w-3.5" />
              Teacher & University Jury Hub
            </span>
            <h1 className="font-editorial text-3xl font-bold sm:text-4xl">
              Research Evidence, Rubrics & Analytics
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-parchment/80">
              Complete pedagogical documentation for{' '}
              <em>
                “Teaching Speaking Skills to Schoolchildren Through Digital Gamified Tools (Basic
                General Education, Grades 5–9, EFL)”
              </em>
              .
            </p>
          </div>
          <div className="no-print flex flex-wrap gap-2.5">
            <button
              onClick={exportThesisPack}
              className="tactile-btn rounded-xl bg-emeraldMint px-4 py-2.5 text-xs text-forest-deep shadow-btn-emerald"
            >
              <Download className="h-4 w-4" />
              Export JSON Pack
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-parchment hover:bg-white/20"
            >
              <Printer className="h-4 w-4" />
              Print Summary
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-forest">
              Speaking & Anxiety Evaluation Dashboard
            </h2>
            <p className="text-xs text-ink-muted">
              {dataMode === 'cohort'
                ? 'Illustrative 8-week school-intervention template (labeled sample data, NOT live study participants).'
                : `Showing live browser progress recorded for ${progress.displayName} (${progress.speakingHistory.length} session(s)).`}
            </p>
          </div>

          <div className="no-print flex rounded-full border border-parchment-border bg-white p-1">
            <button
              onClick={() => setDataMode('cohort')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                dataMode === 'cohort' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Sample Cohort Template
            </button>
            <button
              onClick={() => setDataMode('live')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                dataMode === 'live' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Live Learner Data
            </button>
          </div>
        </div>

        {dataMode === 'cohort' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="paper-surface rounded-3xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-editorial text-lg font-bold text-forest">
                  8-Week Speaking vs. FLCAS Anxiety Template
                </h3>
                <span className="pill-badge bg-storyAmber-soft text-[10px] text-storyAmber-deep">
                  Illustrative
                </span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={SAMPLE_COHORT_DATA.weeks}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6DCC8" />
                    <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                    <YAxis domain={[1, 5]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line
                      type="monotone"
                      dataKey="speakingScore"
                      name="Speaking Band (1–5)"
                      stroke="#10A368"
                      strokeWidth={3}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="anxietyFLCAS"
                      name="FLCAS Anxiety (lower=better)"
                      stroke="#C92E24"
                      strokeWidth={2.5}
                      strokeDasharray="5 4"
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="wtcIndex"
                      name="Willingness to Speak"
                      stroke="#E69D45"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="paper-surface rounded-3xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-editorial text-lg font-bold text-forest">
                  Pre- vs. Post-Intervention Rubric Profile
                </h3>
                <span className="pill-badge bg-storyAmber-soft text-[10px] text-storyAmber-deep">
                  Illustrative
                </span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SAMPLE_COHORT_DATA.bandDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6DCC8" />
                    <XAxis dataKey="band" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="pre" name="Pre-Test (Wk 1)" fill="#C4B8A1" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="post" name="Post-Test (Wk 8)" fill="#16302B" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          <div className="paper-surface rounded-3xl p-6">
            {progress.speakingHistory.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-muted">
                No live speaking sessions recorded yet in this browser. Complete any exercise, game,
                or AI chat (or click <strong>Load Demo Profile</strong> in My Path) to populate live
                charts!
              </p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={liveBars}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6DCC8" />
                    <XAxis dataKey="band" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="score" name="Learner Avg Band" fill="#3AE08F" radius={[10, 10, 0, 0]} />
                    <Bar dataKey="benchmark" name="Pass Benchmark (Band 3)" fill="#16302B" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}
      </section>

      {/* CEFR & FGOS Alignment Matrix */}
      <section className="mb-10">
        <h2 className="mb-4 font-editorial text-2xl font-bold text-forest">
          CEFR 2020 × FGOS OOO Speaking Alignment Matrix
        </h2>
        <div className="paper-surface overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-parchment-border bg-forest text-xs uppercase tracking-wider text-parchment">
              <tr>
                <th className="px-5 py-3.5">Grade</th>
                <th className="px-5 py-3.5">CEFR Target</th>
                <th className="px-5 py-3.5">Monologue Goal</th>
                <th className="px-5 py-3.5">Dialogue Focus</th>
                <th className="px-5 py-3.5">Matched Platform Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-border">
              {CEFR_FGOS_MATRIX.map((row) => (
                <tr key={row.grade} className="hover:bg-parchment-warm/50">
                  <td className="px-5 py-4 font-bold text-forest">
                    {row.grade}
                    <div className="font-mono text-[10px] font-normal text-ink-subtle">{row.ages}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="pill-badge bg-emeraldMint-soft text-forest">{row.cefr}</span>
                  </td>
                  <td className="px-5 py-4 text-xs text-ink-muted">{row.monologue}</td>
                  <td className="px-5 py-4 text-xs text-ink-muted">{row.dialogue}</td>
                  <td className="px-5 py-4 text-xs font-semibold text-forest">{row.platformTools}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Self-Determination Theory Mapping */}
      <section className="mb-10">
        <h2 className="mb-4 font-editorial text-2xl font-bold text-forest">
          Gamification Mapped to Self-Determination Theory (SDT)
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {SDT_MAPPING.map((s) => (
            <div
              key={s.need}
              className="paper-surface rounded-3xl border-t-4 p-6"
              style={{ borderTopColor: s.color }}
            >
              <div className="mb-2 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" style={{ color: s.color }} />
                <h3 className="font-editorial text-xl font-bold text-forest">{s.need}</h3>
              </div>
              <p className="text-xs italic text-ink-subtle">{s.theory}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bibliography */}
      <section>
        <h2 className="mb-4 flex items-center gap-2 font-editorial text-2xl font-bold text-forest">
          <BookOpen className="h-6 w-6 text-emeraldMint-deep" />
          Key Academic & Technical References
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {BIBLIOGRAPHY.map((ref) => (
            <a
              key={ref.title}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-surface group flex items-start justify-between gap-3 rounded-2xl p-4 transition hover:border-emeraldMint-deep/50"
            >
              <div>
                <div className="text-xs font-bold text-emeraldMint-deep">{ref.author}</div>
                <div className="mt-0.5 font-editorial text-base font-bold text-forest group-hover:underline">
                  {ref.title}
                </div>
                <div className="mt-1 text-xs text-ink-muted">{ref.note}</div>
              </div>
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-forest" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
