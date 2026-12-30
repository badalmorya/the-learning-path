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
    <div className="pb-20">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              Grades 5–9 · CEFR A1–B1 · Oral English
            </p>
            <h1 className="font-editorial text-4xl font-medium leading-[1.12] text-ink sm:text-[52px]">
              A calmer, game-based way to practice speaking English.
            </h1>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">The Learning Path</span> pairs structured
              speaking exercises, Genially-linked classroom games, and a guided AI conversation
              partner — aligned with CEFR 2020 and Cambridge A2/B1 speaking criteria.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('login')}
                className="tactile-btn focus-ring rounded-full bg-forest px-6 py-3 text-sm text-white hover:bg-forest-light"
              >
                Sign in to start
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className="tactile-btn focus-ring rounded-full border border-parchment-border bg-white px-6 py-3 text-sm text-ink hover:border-forest/30 hover:bg-parchment-warm/60"
              >
                Browse game lounge
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-parchment-border pt-6 text-xs text-ink-subtle">
              <span>
                <strong className="font-mono font-semibold text-ink">03</strong> Interactive exercises
              </span>
              <span>
                <strong className="font-mono font-semibold text-ink">06</strong> Genially references
              </span>
              <span>
                <strong className="font-mono font-semibold text-ink">07</strong> Guided AI scenarios
              </span>
            </div>
          </motion.div>

          {/* Clean Framed Artwork — Zero Floating Stickers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <figure className="overflow-hidden rounded-3xl border border-parchment-border bg-parchment-warm p-2.5 shadow-paper">
              <img
                src="./assets/hero-learning-path.jpg"
                alt="Illustrated stepping-stone campus map representing The Learning Path"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </figure>
            <p className="mt-2.5 text-right font-mono text-[10px] tracking-wide text-ink-subtle">
              Interactive speaking curriculum · Offline-ready native edition
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Methodology Pillars — Clean Hairline Columns */}
      <section className="border-t border-parchment-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mb-12 max-w-xl">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              Structure
            </p>
            <h2 className="font-editorial text-3xl font-medium text-ink sm:text-4xl">
              Three core modules built for classroom and solo speaking.
            </h2>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {[
              {
                num: '01',
                title: 'Interactive exercises',
                body: 'Habit sorting with oral justification, configurable-timer comprehension quizzes, and a branching story with four unlockable endings.',
                action: 'Open exercises',
                route: 'exercises' as AppRoute,
              },
              {
                num: '02',
                title: 'Games arcade',
                body: 'Connected to your original Genially Escape Room, Jumanji board game, and role-play deck — paired with native playable editions.',
                action: 'Open games',
                route: 'games' as AppRoute,
              },
              {
                num: '03',
                title: 'AI conversation coach',
                body: 'Seven realistic scenarios following a five-stage scaffold, concluding with a four-criterion speaking report and phrase upgrades.',
                action: 'Open AI coach',
                route: 'chatbot' as AppRoute,
              },
            ].map((item, i) => (
              <Reveal key={item.num} delay={i * 0.06} className="flex flex-col border-t border-parchment-border pt-6">
                <span className="font-mono text-xs text-ink-subtle">{item.num}</span>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-ink">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                <button
                  onClick={() => onNavigate(item.route)}
                  className="focus-ring mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-forest transition hover:gap-2.5"
                >
                  {item.action}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Five-Stage Conversation Flow */}
      <section className="border-t border-parchment-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                Pedagogical Loop
              </p>
              <h2 className="font-editorial text-3xl font-medium text-ink">
                How every AI speaking session unfolds
              </h2>
            </div>
            <button
              onClick={() => onNavigate('chatbot')}
              className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline"
            >
              Try a dialogue <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Reveal>

          <div className="grid gap-6 border-t border-parchment-border pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { n: '1', t: 'Real situation', d: 'Select one of seven authentic teen or travel contexts.' },
              { n: '2', t: 'Language support', d: 'Review sentence starters, key terms, and follow-ups.' },
              { n: '3', t: 'Choice', d: 'Pick your approach and CEFR difficulty level.' },
              { n: '4', t: 'Conversation', d: 'Respond by voice or keyboard with calm audio replies.' },
              { n: '5', t: 'Feedback', d: 'Receive bands for vocabulary, grammar, pronunciation, and flow.' },
            ].map((s, idx) => (
              <Reveal key={s.n} delay={idx * 0.05}>
                <div className="font-mono text-xs text-forest">0{s.n}</div>
                <div className="mt-2 font-editorial text-lg font-medium text-ink">{s.t}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Syllabus-Style Genially Index */}
      <section className="border-t border-parchment-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                Resource Index
              </p>
              <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                Connected Genially prototypes
              </h2>
            </div>
            <button
              onClick={() => onNavigate('teacher')}
              className="focus-ring text-sm font-medium text-forest hover:underline"
            >
              View research documentation →
            </button>
          </Reveal>

          <div className="divide-y divide-parchment-border border-y border-parchment-border">
            {GENIALLY_RESOURCES.map((res) => (
              <div
                key={res.id}
                className="flex flex-col justify-between gap-3 py-4 transition hover:bg-parchment/60 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onNavigate(res.nativeRoute)}
                      className="text-left font-editorial text-lg font-medium text-ink hover:text-forest"
                    >
                      {res.title}
                    </button>
                    <span className="font-mono text-[11px] uppercase text-ink-subtle">
                      {res.category} · {res.cefrRange}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-ink-muted">{res.subtitle}</p>
                </div>

                <div className="flex shrink-0 items-center gap-5 text-xs font-medium">
                  <button
                    onClick={() => onNavigate(res.nativeRoute)}
                    className="inline-flex items-center gap-1 text-forest hover:underline"
                  >
                    Open native <ArrowRight className="h-3.5 w-3.5" />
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
