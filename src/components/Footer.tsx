import React from 'react';
import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (r: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print border-t border-parchment-border bg-parchment">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-5 py-9 sm:flex-row sm:items-center sm:px-8">
        <div>
          <div className="font-editorial text-base font-semibold text-ink">The Learning Path</div>
          <p className="mt-1 max-w-md text-xs text-ink-subtle">
            Teaching English speaking skills in Grades 5–9 (CEFR A1–B1) through structured games and
            guided conversation. Works offline with zero external fonts.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
          <button onClick={() => onNavigate('dashboard')} className="hover:text-ink">
            Lounge
          </button>
          <button onClick={() => onNavigate('exercises')} className="hover:text-ink">
            Exercises
          </button>
          <button onClick={() => onNavigate('games')} className="hover:text-ink">
            Games
          </button>
          <button onClick={() => onNavigate('chatbot')} className="hover:text-ink">
            AI Coach
          </button>
          <button onClick={() => onNavigate('teacher')} className="hover:text-ink">
            Research
          </button>
        </div>
      </div>
    </footer>
  );
};
