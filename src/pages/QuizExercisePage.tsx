import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Hourglass,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AppRoute } from '../types';
import { QUIZ_DECKS } from '../data/exercisesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { sfx } from '../utils/audio';
import { speakText, startListening, isSpeechRecognitionSupported } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface QuizExercisePageProps {
  onNavigate: (r: AppRoute) => void;
}

const TONE_STYLES = {
  teal: 'from-[#16302B] to-[#2F6A5F]',
  amber: 'from-[#8F5A1C] to-[#D99B43]',
  coral: 'from-[#7A211B] to-[#C92E24]',
  forest: 'from-[#1E3B2B] to-[#46795C]',
};

export const QuizExercisePage: React.FC<QuizExercisePageProps> = ({ onNavigate }) => {
  const { progress, markExerciseComplete } = useProgress();
  const [deckIdx, setDeckIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [timerMode, setTimerMode] = useState<'standard' | 'relaxed' | 'off'>('standard');
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState('');

  const deck = QUIZ_DECKS[deckIdx];
  const question = deck.questions[qIdx];
  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'quiz')!;

  const maxSec =
    timerMode === 'relaxed'
      ? deck.secondsPerQuestion * 2
      : timerMode === 'standard'
      ? deck.secondsPerQuestion
      : 0;
  const [secondsLeft, setSecondsLeft] = useState(maxSec);

  useEffect(() => {
    setSecondsLeft(maxSec);
  }, [qIdx, deckIdx, timerMode, maxSec]);

  useEffect(() => {
    if (viewMode !== 'native' || finished || selectedId || timerMode === 'off') return;
    if (secondsLeft <= 0) {
      setSelectedId('timeout');
      setStreak(0);
      sfx.wrong(progress.soundEnabled);
      return;
    }
    const id = setTimeout(() => {
      setSecondsLeft((s) => s - 1);
      if (secondsLeft <= 4 && secondsLeft > 0) sfx.tick(progress.soundEnabled);
    }, 1000);
    return () => clearTimeout(id);
  }, [secondsLeft, viewMode, finished, selectedId, timerMode, progress.soundEnabled]);

  const chooseOption = (optId: string) => {
    if (selectedId) return;
    const opt = question.options.find((o) => o.id === optId);
    setSelectedId(optId);
    if (opt?.isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      sfx.correct(progress.soundEnabled);
    } else {
      setStreak(0);
      sfx.wrong(progress.soundEnabled);
    }
  };

  const nextQuestion = () => {
    setVoiceFeedback('');
    if (qIdx + 1 < deck.questions.length) {
      setQIdx((i) => i + 1);
      setSelectedId(null);
    } else {
      setFinished(true);
      const pct = score / deck.questions.length;
      const key = pct >= 0.8 ? `quiz-ace:${deck.id}` : `quiz:${deck.id}`;
      markExerciseComplete(key, Math.round(deck.xpReward * Math.max(0.5, pct)), deck.title, {
        source: 'quiz',
        title: deck.title,
        level: deck.level,
        vocabulary: pct >= 0.8 ? 4.5 : 3.5,
        grammar: pct >= 0.8 ? 4.0 : 3.0,
        pronunciation: 3.5,
        interaction: pct >= 0.8 ? 4.0 : 3.0,
      });
    }
  };

  const restart = (newDeckIdx = deckIdx) => {
    setDeckIdx(newDeckIdx);
    setQIdx(0);
    setScore(0);
    setStreak(0);
    setSelectedId(null);
    setFinished(false);
    setVoiceFeedback('');
    setSecondsLeft(
      timerMode === 'relaxed'
        ? QUIZ_DECKS[newDeckIdx].secondsPerQuestion * 2
        : timerMode === 'standard'
        ? QUIZ_DECKS[newDeckIdx].secondsPerQuestion
        : 0
    );
  };

  const handleVoicePick = () => {
    if (selectedId || listening) return;
    if (!isSpeechRecognitionSupported()) {
      setVoiceFeedback('Microphone unavailable here — click any answer card directly!');
      return;
    }
    setListening(true);
    setVoiceFeedback('Listening... say your chosen sentence!');
    startListening({
      onResult: (transcript) => {
        setListening(false);
        const low = transcript.toLowerCase();
        // Match option with highest word overlap
        let best = question.options[0];
        let bestHits = 0;
        for (const opt of question.options) {
          const words = opt.sayCue.toLowerCase().split(/\s+/);
          const hits = words.filter((w) => w.length > 2 && low.includes(w)).length;
          if (hits > bestHits) {
            bestHits = hits;
            best = opt;
          }
        }
        if (bestHits >= 2) {
          setVoiceFeedback(`Heard: "${transcript}" → selected option!`);
          chooseOption(best.id);
        } else {
          setVoiceFeedback(`Heard: "${transcript}". Try speaking more of the phrase or click a card.`);
        }
      },
      onError: (msg) => {
        setListening(false);
        setVoiceFeedback(msg);
      },
      onEnd: () => setListening(false),
    });
  };

  const formatTimer = (sec: number) => `00:${String(Math.max(0, sec)).padStart(2, '0')}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('exercises')}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exercises
          </button>
          {QUIZ_DECKS.map((d, idx) => (
            <button
              key={d.id}
              onClick={() => restart(idx)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                deckIdx === idx
                  ? 'bg-editorialRed text-white'
                  : 'border border-parchment-border bg-parchment-card text-ink-muted hover:text-forest'
              }`}
            >
              {d.edition}
            </button>
          ))}
        </div>

        <button
          onClick={() => setViewMode(viewMode === 'native' ? 'genially' : 'native')}
          className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
        >
          {viewMode === 'native' ? (
            <>
              <ExternalLink className="h-3.5 w-3.5" />
              View Genially Original
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5 text-editorialRed" />
              Back to Native Quiz
            </>
          )}
        </button>
      </div>

      {viewMode === 'genially' ? (
        <GeniallyEmbed resource={geniallyRes} onSwitchNative={() => setViewMode('native')} />
      ) : (
        /* Signature Editorial Newsprint Card matching Genially Screenshot #2 */
        <div className="newsprint-surface overflow-hidden rounded-[2rem] border-2 border-[#1B2420] shadow-tactile">
          {/* Crimson Editorial Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#C92E24] px-5 py-4 text-parchment sm:px-8">
            <div className="flex items-center gap-3">
              {/* Flip-clock timer box */}
              <div className="flex items-center gap-2 rounded-lg border-2 border-[#1B2420] bg-[#F5EFE0] px-3 py-1.5 font-mono text-lg font-bold text-[#1B2420] shadow-sm sm:text-xl">
                <Hourglass className="h-4 w-4 text-[#C92E24]" />
                <span>{timerMode === 'off' ? '∞' : formatTimer(secondsLeft)}</span>
              </div>
              <div className="hidden rounded-full bg-[#1B2420] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F5EFE0] sm:block">
                Q{qIdx + 1} / {deck.questions.length} · Streak {streak}🔥
              </div>
            </div>

            {/* Anxiety-Friendly Timer Switch */}
            <div className="flex items-center gap-1 rounded-full bg-[#1B2420]/25 p-1 text-[11px] font-bold">
              {(['standard', 'relaxed', 'off'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setTimerMode(m)}
                  className={`rounded-full px-2.5 py-1 capitalize transition ${
                    timerMode === m ? 'bg-[#F5EFE0] text-[#1B2420]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {m === 'off' ? 'No Timer' : m}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {finished ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C92E24] font-mono text-2xl font-bold text-white shadow-btn-red">
                  {score}/{deck.questions.length}
                </div>
                <h2 className="font-editorial text-3xl font-bold text-[#1B2420]">
                  Extra! Extra! Quiz Edition Complete
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                  You scored <strong>{Math.round((score / deck.questions.length) * 100)}%</strong> on{' '}
                  {deck.title}. Every rapid-fire round builds faster lexical recall in real speech!
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => restart()}
                    className="tactile-btn focus-ring rounded-2xl bg-[#1B2420] px-6 py-3 text-sm text-[#F5EFE0]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Play Again
                  </button>
                  <button
                    onClick={() => onNavigate('story')}
                    className="tactile-btn focus-ring rounded-2xl bg-[#C92E24] px-6 py-3 text-sm text-white shadow-btn-red"
                  >
                    Next: Branching Story
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Newspaper Meta */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#1B2420]/20 pb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#1B2420]/70">
                    <span>{deck.title}</span>
                    <span>{question.skillFocus} · {question.level}</span>
                  </div>

                  {/* Bold Editorial Question Headline */}
                  <h1 className="mx-auto my-6 max-w-2xl text-center font-editorial text-2xl font-extrabold leading-snug text-[#1B2420] sm:text-3xl">
                    {question.lead}{' '}
                    <span className="text-[#C92E24]">{question.highlight}</span>{' '}
                    {question.tail}
                  </h1>

                  {/* Audio & Speak Bar */}
                  <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      onClick={() =>
                        speakText(`${question.lead} ${question.highlight} ${question.tail}`)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1B2420]/25 bg-white px-4 py-1.5 text-xs font-bold text-[#1B2420] transition hover:bg-[#1B2420] hover:text-[#F5EFE0]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Read Question
                    </button>
                    <button
                      onClick={handleVoicePick}
                      disabled={Boolean(selectedId)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition disabled:opacity-45 ${
                        listening
                          ? 'animate-pulse bg-[#C92E24] text-white'
                          : 'border border-[#1B2420] bg-[#1B2420] text-[#5AF5A3]'
                      }`}
                    >
                      {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                      {listening ? 'Listening...' : 'Say Your Answer'}
                    </button>
                  </div>

                  {voiceFeedback && (
                    <p className="mb-4 text-center text-xs font-semibold text-[#C92E24]">
                      {voiceFeedback}
                    </p>
                  )}

                  {/* Option Cards with Editorial Split Layout + Arrows */}
                  <div className="mx-auto max-w-2xl divide-y divide-[#1B2420]/20">
                    {question.options.map((opt) => {
                      const isPicked = selectedId === opt.id;
                      const showRight = selectedId && opt.isCorrect;
                      const showWrong = isPicked && !opt.isCorrect;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => chooseOption(opt.id)}
                          disabled={Boolean(selectedId)}
                          className={`group flex w-full items-center gap-4 py-4 text-left transition sm:gap-6 ${
                            selectedId ? 'cursor-default' : 'hover:bg-white/60'
                          } ${showRight ? 'bg-emeraldMint-soft/70 px-3 rounded-xl' : ''} ${
                            showWrong ? 'bg-editorialRed-soft/80 px-3 rounded-xl' : ''
                          }`}
                        >
                          {/* Visual Photo-Style Emblem */}
                          <div
                            className={`flex h-20 w-28 shrink-0 items-center justify-center rounded-sm bg-gradient-to-br text-4xl shadow-md sm:h-24 sm:w-40 ${TONE_STYLES[opt.visualTone]}`}
                          >
                            {opt.emoji}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="font-editorial text-lg font-bold leading-snug text-[#1B2420] sm:text-xl">
                              {opt.text}
                            </div>
                            <div className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B2420]/70">
                              {showRight ? (
                                <span className="flex items-center gap-1 text-emeraldMint-deep">
                                  <CheckCircle2 className="h-4 w-4" /> Correct!
                                </span>
                              ) : showWrong ? (
                                <span className="flex items-center gap-1 text-editorialRed">
                                  <XCircle className="h-4 w-4" /> Not quite
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 transition group-hover:translate-x-1 group-hover:text-[#C92E24]">
                                  Choose <ArrowRight className="h-5 w-5 stroke-[2.5]" />
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation + Next */}
                  {selectedId && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mx-auto mt-6 max-w-2xl rounded-2xl border-2 border-[#1B2420] bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C92E24]">
                            {selectedId === 'timeout' ? 'Time Up — Learning Tip' : 'Speaking Insight'}
                          </div>
                          <p className="mt-1 text-sm text-ink">{question.explanation}</p>
                        </div>
                        <button
                          onClick={nextQuestion}
                          className="tactile-btn focus-ring shrink-0 rounded-xl bg-[#C92E24] px-5 py-2.5 text-sm text-white shadow-btn-red"
                        >
                          {qIdx + 1 < deck.questions.length ? 'Next Question' : 'See Results'}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
