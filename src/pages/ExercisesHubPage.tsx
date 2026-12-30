import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../types';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';

interface ExercisesHubPageProps {
  onNavigate: (r: AppRoute) => void;
}

const ART: Record<string, string> = {
  matching: './assets/story-vault.jpg',
  quiz: './assets/story-observatory.jpg',
  story: './assets/story-door.jpg',
};

export const ExercisesHubPage: React.FC<ExercisesHubPageProps> = ({ onNavigate }) => {
  const items = GENIALLY_RESOURCES.filter((r) => r.category === 'exercise');

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <h1 className="font-editorial text-3xl font-medium text-ink sm:text-4xl">Exercises</h1>
      <p className="mt-1.5 text-sm text-ink-muted">Choose a speaking activity.</p>

      <div className="mt-8 grid gap-7 md:grid-cols-3">
        {items.map((res) => (
          <article key={res.id} className="group flex flex-col">
            <button
              onClick={() => onNavigate(res.nativeRoute)}
              className="focus-ring overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm"
            >
              <img
                src={ART[res.kind]}
                alt={res.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {res.cefrRange} · {res.duration}
            </div>
            <h2 className="mt-1 font-editorial text-xl font-medium text-ink">{res.title}</h2>
            <div className="mt-3 flex items-center justify-between border-t border-parchment-border pt-2.5 text-xs font-medium">
              <button
                onClick={() => onNavigate(res.nativeRoute)}
                className="inline-flex items-center gap-1 text-forest hover:gap-2 transition-all"
              >
                Open <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-subtle hover:text-ink"
              >
                Genially <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
