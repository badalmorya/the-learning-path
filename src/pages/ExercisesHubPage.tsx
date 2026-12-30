import React from 'react';
import { ArrowRight, ExternalLink, KeyRound, LayoutGrid, Timer, Sparkles } from 'lucide-react';
import { AppRoute } from '../types';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { STORY_ENDING_IDS } from '../data/exercisesData';

interface ExercisesHubPageProps {
  onNavigate: (r: AppRoute) => void;
}

export const ExercisesHubPage: React.FC<ExercisesHubPageProps> = ({ onNavigate }) => {
  const { progress } = useProgress();
  const exerciseResources = GENIALLY_RESOURCES.filter((r) => r.category === 'exercise');

  const meta = {
    matching: {
      icon: <LayoutGrid className="h-6 w-6" />,
      themeClass: 'dot-grid-teal text-parchment',
      badge: 'Drag & Drop + Voice',
      status: `${progress.completedExercises.filter((i) => i.startsWith('matching:')).length}/3 packs`,
      accentBtn: 'bg-emeraldMint text-forest-deep shadow-btn-emerald',
    },
    quiz: {
      icon: <Timer className="h-6 w-6" />,
      themeClass: 'bg-editorialRed text-parchment',
      badge: 'Editorial Timer Quiz',
      status: `${progress.completedExercises.filter((i) => i.startsWith('quiz-ace:')).length} aced`,
      accentBtn: 'bg-editorialRed text-white shadow-btn-red',
    },
    story: {
      icon: <KeyRound className="h-6 w-6" />,
      themeClass: 'bg-gradient-to-br from-[#5A4430] to-forest text-parchment',
      badge: 'Choose Your Story',
      status: `${progress.storyEndingsUnlocked.length}/${STORY_ENDING_IDS.length} endings`,
      accentBtn: 'bg-storyAmber text-forest-deep shadow-btn-amber',
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="pill-badge mb-2 bg-emeraldMint-soft text-forest">
            <Sparkles className="h-3.5 w-3.5 text-emeraldMint-deep" />
            Interactive Exercises
          </span>
          <h1 className="font-editorial text-3xl font-bold text-forest sm:text-4xl">
            Active Speaking Exercises
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
            Built natively with tactile interactions, oral justification prompts, and direct links
            to your Genially prototypes. Works 100% smoothly online or offline.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {exerciseResources.map((res) => {
          const m = meta[res.kind as 'matching' | 'quiz' | 'story'];
          return (
            <div
              key={res.id}
              className="paper-surface flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1"
            >
              <div className={`relative flex h-44 flex-col justify-between p-6 ${m.themeClass}`}>
                {res.kind === 'story' && (
                  <img
                    src="/assets/story-door.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity"
                  />
                )}
                <div className="relative flex items-center justify-between">
                  <span className="pill-badge bg-white/15 text-[10px] text-white backdrop-blur">
                    {m.badge}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                    {m.icon}
                  </div>
                </div>
                <div className="relative">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-white/75">
                    {res.cefrRange} · {res.duration}
                  </div>
                  <h2 className="mt-1 font-editorial text-2xl font-bold">{res.title}</h2>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-forest">{res.subtitle}</p>
                <p className="mt-2 rounded-xl bg-parchment-warm p-3 text-xs leading-relaxed text-ink-muted">
                  <strong className="text-forest">Why it works:</strong> {res.pedagogyNote}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs font-mono font-bold text-ink-subtle">
                  <span>Progress: {m.status}</span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans text-forest hover:underline"
                  >
                    Genially Link <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <button
                  onClick={() => onNavigate(res.nativeRoute)}
                  className={`tactile-btn focus-ring mt-5 w-full rounded-2xl px-4 py-3 text-sm ${m.accentBtn}`}
                >
                  Launch Exercise
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
