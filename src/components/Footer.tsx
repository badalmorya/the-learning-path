import React from 'react';
import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (r: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print border-t border-parchment-border bg-parchment">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-ink-subtle sm:px-8">
        <span className="font-editorial text-sm font-medium text-ink">English Practice Website</span>
        <div className="flex flex-wrap gap-5">
          <button onClick={() => onNavigate('dashboard')} className="hover:text-ink">Lounge</button>
          <button onClick={() => onNavigate('exercises')} className="hover:text-ink">Exercises</button>
          <button onClick={() => onNavigate('games')} className="hover:text-ink">Games</button>
          <button onClick={() => onNavigate('chatbot')} className="hover:text-ink">AI Coach</button>
          <button onClick={() => onNavigate('teacher')} className="hover:text-ink">Research</button>
        </div>
      </div>
    </footer>
  );
};
