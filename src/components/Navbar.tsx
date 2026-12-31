import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Menu, X } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { PLAYER_AVATARS } from '../data/readinessData';
import { EASE_EDITORIAL } from './Motion';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
}

const NAV_ITEMS: { id: AppRoute; label: string; match: AppRoute[] }[] = [
  { id: 'dashboard', label: 'Lounge', match: ['dashboard'] },
  { id: 'exercises', label: 'Exercises', match: ['exercises', 'matching', 'quiz', 'story'] },
  { id: 'games', label: 'Games', match: ['games', 'escape', 'jumanji', 'roleplay'] },
  { id: 'chatbot', label: 'AI Coach', match: ['chatbot'] },
  { id: 'teacher', label: 'Research', match: ['teacher'] },
];

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const { progress } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const avatar = PLAYER_AVATARS.find((a) => a.id === progress.avatarId) ?? PLAYER_AVATARS[0];

  const go = (r: AppRoute) => {
    onNavigate(r);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/60 shadow-[0_4px_24px_-16px_rgba(27,59,49,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <button
          onClick={() => go('home')}
          className="focus-ring flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-white">
            <Compass className="h-4 w-4 stroke-[1.75]" />
          </span>
          <span className="font-editorial text-[17px] font-semibold tracking-tight text-ink">
            English Practice Website
          </span>
        </button>

        {/* Quiet Single-Line Nav with Sliding Underline */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = item.match.includes(route);
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`focus-ring relative whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  active ? 'text-forest' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] rounded-full bg-forest"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          {progress.isLoggedIn ? (
            <button
              onClick={() => go('login')}
              className="focus-ring hidden items-center gap-2 whitespace-nowrap rounded-full border border-parchment-border bg-white py-1 pl-1.5 pr-3 text-[13px] font-medium text-ink transition hover:border-forest/30 md:flex"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold"
                style={{ backgroundColor: avatar.bg, color: avatar.ring }}
              >
                {avatar.emoji}
              </span>
              <span className="max-w-[96px] truncate">{progress.displayName}</span>
            </button>
          ) : (
            <button
              onClick={() => go('login')}
              className="focus-ring hidden whitespace-nowrap rounded-full bg-forest px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-forest-light md:inline-flex"
            >
              Sign in
            </button>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-parchment-border bg-white text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t border-parchment-border bg-white md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const active = item.match.includes(route);
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium ${
                      active ? 'bg-emeraldMint-soft text-forest' : 'text-ink-muted hover:bg-parchment-warm'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => go('login')}
                className="mt-2 block w-full rounded-lg bg-forest px-3.5 py-2.5 text-center text-sm font-medium text-white"
              >
                {progress.isLoggedIn ? `Account (${progress.displayName})` : 'Sign in'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
