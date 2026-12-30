import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../types';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { EASE_EDITORIAL, Reveal } from '../components/Motion';

interface LandingPageProps {
  onNavigate: (r: AppRoute) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="pb-16">
      {/* Minimal Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              Grades 5–9 · A1–B1
            </p>
            <h1 className="font-editorial text-4xl font-medium leading-[1.1] text-ink sm:text-[52px]">
              Practice speaking through play.
            </h1>
            <p className="mt-4 text-base text-ink-muted">
              Exercises, games, and an AI speaking coach — all in one calm space.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('login')}
                className="tactile-btn focus-ring rounded-full bg-forest px-6 py-3 text-sm text-white hover:bg-forest-light"
              >
                Sign in
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className="tactile-btn focus-ring rounded-full border border-parchment-border bg-white px-6 py-3 text-sm text-ink hover:border-forest/30"
              >
                Open lounge
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <figure className="overflow-hidden rounded-3xl border border-parchment-border bg-parchment-warm p-2 shadow-paper">
              <img
                src="./assets/hero-learning-path.jpg"
                alt="English Practice Website campus illustration"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </figure>
          </motion.div>
        </div>
      </section>

      {/* 3 Simple Entry Cards */}
      <section className="border-t border-parchment-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { num: '01', title: 'Exercises', note: 'Matching, quiz, story.', route: 'exercises' as AppRoute },
              { num: '02', title: 'Games', note: 'Escape room, Jumanji, role-play.', route: 'games' as AppRoute },
              { num: '03', title: 'AI Coach', note: '7 real chats with feedback.', route: 'chatbot' as AppRoute },
            ].map((item, i) => (
              <Reveal key={item.num} delay={i * 0.05}>
                <button
                  onClick={() => onNavigate(item.route)}
                  className="group flex w-full flex-col rounded-2xl border border-parchment-border bg-parchment/50 p-6 text-left transition hover:border-forest/30 hover:bg-white"
                >
                  <span className="font-mono text-xs text-ink-subtle">{item.num}</span>
                  <span className="mt-2 font-editorial text-2xl font-medium text-ink group-hover:text-forest">
                    {item.title}
                  </span>
                  <span className="mt-1 text-sm text-ink-muted">{item.note}</span>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-forest">
                    Open <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Genially Links */}
      <section className="border-t border-parchment-border">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-editorial text-xl font-medium text-ink">Genially links</h2>
            <button
              onClick={() => onNavigate('teacher')}
              className="text-xs font-medium text-forest hover:underline"
            >
              Research hub →
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {GENIALLY_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-parchment-border bg-white px-4 py-3 text-sm font-medium text-ink transition hover:border-forest/30"
              >
                <span className="truncate">{res.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
