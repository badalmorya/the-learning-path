import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import { EASE_EDITORIAL, Reveal } from '../components/Motion';

interface LandingPageProps {
  onNavigate: (r: AppRoute) => void;
}

const ENROLL_KEY = 'english-practice-enrollments-v1';

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { progress, loginPlayer } = useProgress();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('');
  const [courseLength, setCourseLength] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const scrollToEnroll = () => {
    const el = document.getElementById('enroll-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || 'Learner';
    try {
      const existing = JSON.parse(window.localStorage.getItem(ENROLL_KEY) || '[]');
      window.localStorage.setItem(
        ENROLL_KEY,
        JSON.stringify([
          {
            name: cleanName,
            email: email.trim(),
            goal: goal.trim(),
            courseLength: courseLength.trim(),
            date: new Date().toISOString(),
          },
          ...(Array.isArray(existing) ? existing : []),
        ].slice(0, 20))
      );
    } catch {
      // ignore storage errors
    }
    loginPlayer({
      displayName: cleanName,
      avatarId: progress.avatarId ?? 'beret',
      grade: progress.grade ?? 7,
      classCode: '',
      cefrLevel: progress.cefrLevel,
      role: 'student',
      dailyGoalMinutes: 15,
      moodLevel: 4,
    });
    setSubmitted(true);
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* BAND 1 — BOLD ORANGE HERO */}
      <section className="bg-[#FF6B00] px-4 pb-8 pt-6 sm:px-8 sm:pb-12 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-md shadow-lg"
        >
          <img
            src="./assets/front/front-hero.jpg"
            alt="Smiling students holding notebooks for English Practice Website"
            className="h-[340px] w-full object-cover object-top sm:h-[460px] lg:h-[520px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/35"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <h1 className="font-sans text-4xl font-black uppercase leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
              ENGLISH PRACTICE
              <br />
              WEBSITE
            </h1>
            <button
              onClick={scrollToEnroll}
              className="mt-7 rounded-full bg-white px-9 py-3 text-sm font-bold text-[#1B1F1D] shadow-md transition duration-200 hover:scale-[1.03] hover:bg-[#FAF9F6]"
            >
              Explore
            </button>
          </div>
        </motion.div>
      </section>

      {/* BAND 2 — YELLOW STATEMENT */}
      <section className="bg-[#F8D900] px-4 pb-12 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="overflow-hidden rounded-sm shadow-sm">
              <img
                src="./assets/front/front-team.jpg"
                alt="Three smiling English learners in front of a bright teal studio backdrop"
                className="h-[280px] w-full object-cover object-top sm:h-[400px] lg:h-[440px]"
              />
            </div>
            <p className="mx-auto mt-10 max-w-xl text-center font-sans text-lg font-medium leading-snug text-[#421506] sm:text-2xl">
              Switching careers, building a new skill, or finally making time for yourself? This
              English Practice Website gives you structure without the academic pressure.
            </p>
          </Reveal>
        </div>
      </section>

      {/* BAND 3 — YELLOW ENROLL NOW FORM */}
      <section
        id="enroll-section"
        className="relative bg-[#F8D900] px-4 pb-16 pt-6 sm:px-8 sm:pb-24"
      >
        {/* Decorative warm string lights SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 90"
          className="pointer-events-none absolute left-0 top-0 h-20 w-[340px] opacity-90 sm:w-[460px]"
          fill="none"
        >
          <path d="M-10 12 Q 210 92 520 -8" stroke="#5A2A08" strokeWidth="2.5" />
          {[
            { cx: 52, cy: 31 },
            { cx: 118, cy: 48 },
            { cx: 186, cy: 55 },
            { cx: 254, cy: 53 },
            { cx: 320, cy: 42 },
            { cx: 386, cy: 25 },
          ].map((b) => (
            <g key={b.cx}>
              <line x1={b.cx} y1={b.cy - 6} x2={b.cx} y2={b.cy + 2} stroke="#5A2A08" strokeWidth="2" />
              <circle cx={b.cx} cy={b.cy + 10} r="10" fill="#FFF7B2" opacity="0.5" />
              <ellipse cx={b.cx} cy={b.cy + 9} rx="5.5" ry="7" fill="#FFFBE0" stroke="#D9A800" strokeWidth="1" />
            </g>
          ))}
        </svg>

        <div className="mx-auto grid max-w-6xl items-center gap-12 pt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-sans text-4xl font-black tracking-tight text-[#4A1205] sm:text-5xl">
              Enroll now
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4A1205]/90">
              Tell us what you&apos;re interested in and we&apos;ll match you with the right
              program. We&apos;ll be in touch within one business day.
            </p>

            {/* Open Book + Glowing Lightbulb Illustration SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 180"
              className="mt-8 h-36 w-44 sm:h-40 sm:w-48"
              fill="none"
            >
              {/* Rays */}
              <g stroke="#2C1A0B" strokeWidth="2.5" strokeLinecap="round">
                <line x1="110" y1="10" x2="110" y2="24" />
                <line x1="76" y1="22" x2="86" y2="33" />
                <line x1="144" y1="22" x2="134" y2="33" />
                <line x1="60" y1="54" x2="73" y2="54" />
                <line x1="147" y1="54" x2="160" y2="54" />
              </g>
              {/* Bulb */}
              <path
                d="M110 30C94 30 82 42 82 57C82 68 89 75 95 82C98 85 99 89 99 94H121C121 89 122 85 125 82C131 75 138 68 138 57C138 42 126 30 110 30Z"
                fill="#FFFBE0"
                stroke="#2C1A0B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M101 94H119M102 100H118M105 106H115"
                stroke="#2C1A0B"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M103 65L107 53L113 62L117 51" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Open Book */}
              <path
                d="M28 124C54 114 84 116 110 132C136 116 166 114 192 124L185 156C160 147 134 149 110 164C86 149 60 147 35 156L28 124Z"
                fill="#FFFFFF"
                stroke="#2C1A0B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M22 132L32 162C58 154 84 156 110 170C136 156 162 154 188 162L198 132"
                stroke="#2C1A0B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="110" y1="132" x2="110" y2="164" stroke="#2C1A0B" strokeWidth="2.5" />
            </svg>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-3xl border-2 border-[#4A1205]/20 bg-white p-8 shadow-md">
                <div className="flex items-center gap-3 text-[#1B3B31]">
                  <CheckCircle2 className="h-7 w-7" />
                  <h3 className="font-sans text-2xl font-black text-[#4A1205]">
                    Welcome, {name.trim() || 'Learner'}!
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4A1205]/80">
                  Your enrollment preferences are saved locally in this browser and your profile is
                  ready. Jump straight into exercises, games, or the AI speaking coach now.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#E05E00]"
                  >
                    Enter practice lounge
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-[#4A1205]/25 px-5 py-3 text-sm font-semibold text-[#4A1205] hover:bg-[#FAF9F6]"
                  >
                    Edit form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnroll} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#4A1205]">Name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#4A1205]/35 bg-transparent px-4 py-3 text-sm font-medium text-[#2C1A0B] placeholder:text-[#4A1205]/40 outline-none focus:border-[#4A1205] focus:bg-white/40"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#4A1205]">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#4A1205]/35 bg-transparent px-4 py-3 text-sm font-medium text-[#2C1A0B] placeholder:text-[#4A1205]/40 outline-none focus:border-[#4A1205] focus:bg-white/40"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#4A1205]">
                    What do you want to learn?
                  </label>
                  <textarea
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="Speaking confidence, travel dialogues, school exams..."
                    className="w-full resize-none rounded-xl border border-[#4A1205]/35 bg-transparent px-4 py-3 text-sm font-medium text-[#2C1A0B] placeholder:text-[#4A1205]/40 outline-none focus:border-[#4A1205] focus:bg-white/40"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#4A1205]">
                    What&apos;s your ideal course length?
                  </label>
                  <input
                    value={courseLength}
                    onChange={(e) => setCourseLength(e.target.value)}
                    placeholder="e.g., 4 weeks, 15 minutes a day"
                    className="w-full rounded-xl border border-[#4A1205]/35 bg-transparent px-4 py-3 text-sm font-medium text-[#2C1A0B] placeholder:text-[#4A1205]/40 outline-none focus:border-[#4A1205] focus:bg-white/40"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-[#FF6B00] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#E05E00] active:scale-[0.99]"
                >
                  Start my enrollment
                </button>
                <p className="text-center text-[11px] font-medium text-[#4A1205]/65">
                  Saved locally in your browser — no password is ever asked.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* BAND 4 — PINK "DEVELOP SKILLS" + "WHY CHOOSE ENGLISH" */}
      <section className="bg-[#FF9EC2] px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <Reveal className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-bold text-[#4A0E17]">What you&apos;ll learn</p>
                <h2 className="mt-2 font-sans text-4xl font-black leading-[1.03] tracking-tight text-[#4A0E17] sm:text-6xl">
                  Develop skills with confidence
                </h2>
              </div>
              <p className="mt-8 max-w-md text-base leading-relaxed text-[#4A0E17]/90 sm:mt-16">
                No theory for the sake of theory. Every lesson connects to something real you can
                use at work or in your own projects.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm shadow-sm">
                <img
                  src="./assets/front/front-camera.jpg"
                  alt="Smiling learner looking through a camera in a bright green hoodie"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Why choose English — 3 White Cards */}
          <div className="mt-20">
            <Reveal>
              <h2 className="font-sans text-3xl font-black tracking-tight text-[#4A0E17] sm:text-5xl">
                Why choose English
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  img: './assets/front/front-card1.jpg',
                  alt: 'Learner practicing actively',
                  title: 'Practical learning',
                  text: 'Apply new skills through real-world exercises and guided activities.',
                  route: 'exercises' as AppRoute,
                },
                {
                  img: './assets/front/front-card2.jpg',
                  alt: 'Experienced smiling teacher',
                  title: 'Expert instruction',
                  text: 'Learn from experienced professionals sharing industry knowledge.',
                  route: 'chatbot' as AppRoute,
                },
                {
                  img: './assets/front/front-card3.jpg',
                  alt: 'Happy learner holding bright flowers',
                  title: 'Flexible pathways',
                  text: 'Choose programs that fit your goals, schedule, and level of experience.',
                  route: 'games' as AppRoute,
                },
              ].map((card, i) => (
                <Reveal key={card.title} delay={i * 0.06}>
                  <button
                    onClick={() => onNavigate(card.route)}
                    className="group flex h-full w-full flex-col overflow-hidden bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={card.img}
                        alt={card.alt}
                        className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-sans text-xl font-extrabold text-[#4A0E17]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4A0E17]/80">
                        {card.text}
                      </p>
                      <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00]">
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5 — BOTTOM ORANGE CTA */}
      <section className="bg-[#FF6B00] px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-bold text-[#421506]">#EnglishPracticeWebsite</p>
              <h2 className="mt-3 font-sans text-4xl font-black leading-[1.02] tracking-tight text-[#421506] sm:text-6xl">
                Learn,
                <br />
                practice, and
                <br />
                grow
              </h2>
            </div>

            <div className="mt-10 sm:mt-16">
              <p className="max-w-md text-base leading-relaxed text-[#421506]/90">
                Walk away with something real, like a skill you&apos;ve practiced, a peer who gets
                it, and a clear next step.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#1B1F1D] shadow-sm transition hover:bg-[#FAF9F6]"
                >
                  Open practice lounge
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate('chatbot')}
                  className="rounded-full border border-[#421506]/30 px-6 py-3 text-sm font-bold text-[#421506] transition hover:bg-white/20"
                >
                  Try AI Coach
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm shadow-sm">
              <img
                src="./assets/front/front-cta.jpg"
                alt="Joyful learner making a peace sign in an orange jacket"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
