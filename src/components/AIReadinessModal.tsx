import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mic, MicOff, Volume2, X } from 'lucide-react';
import { ReadinessResult } from '../types';
import { MOOD_OPTIONS, MissionCatalogItem } from '../data/readinessData';
import { useProgress } from '../context/ProgressContext';
import { evaluateReadiness } from '../utils/readinessEngine';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech';
import { EASE_EDITORIAL } from './Motion';

interface AIReadinessModalProps {
  mission: MissionCatalogItem | null;
  onClose: () => void;
  onLaunch: () => void;
}

export const AIReadinessModal: React.FC<AIReadinessModalProps> = ({
  mission,
  onClose,
  onLaunch,
}) => {
  const { progress, recordReadinessResult } = useProgress();
  const [mood, setMood] = useState<number>(progress.moodLevel ?? 3);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [usedVoice, setUsedVoice] = useState(false);
  const [voiceConfidence, setVoiceConfidence] = useState(0.88);
  const [listeningField, setListeningField] = useState<1 | 2 | null>(null);
  const [voiceNote, setVoiceNote] = useState('');
  const [phase, setPhase] = useState<'warmup' | 'scanning' | 'verdict'>('warmup');
  const [result, setResult] = useState<ReadinessResult | null>(null);

  useEffect(() => {
    if (mission) {
      setMood(progress.moodLevel ?? 3);
      setAnswer1('');
      setAnswer2('');
      setUsedVoice(false);
      setVoiceConfidence(0.88);
      setListeningField(null);
      setVoiceNote('');
      setPhase('warmup');
      setResult(null);
    }
  }, [mission?.route, progress.moodLevel]);

  if (!mission) return null;

  const handleMic = (field: 1 | 2) => {
    if (listeningField) return;
    if (!isSpeechRecognitionSupported()) {
      setVoiceNote('Microphone input is unavailable in this browser. Type your response or load an example.');
      return;
    }
    setVoiceNote('');
    setListeningField(field);
    startListening({
      onInterim: (txt) => (field === 1 ? setAnswer1(txt) : setAnswer2(txt)),
      onResult: (transcript, conf) => {
        setListeningField(null);
        setUsedVoice(true);
        setVoiceConfidence(conf);
        if (field === 1) setAnswer1(transcript);
        else setAnswer2(transcript);
      },
      onError: (msg) => {
        setListeningField(null);
        setVoiceNote(msg);
      },
      onEnd: () => setListeningField(null),
    });
  };

  const fillExamples = () => {
    setAnswer1(mission.readinessPrompt.example1);
    setAnswer2(mission.readinessPrompt.echoPhrase);
    setVoiceNote('Sample answer inserted — edit it or read it aloud.');
  };

  const runAICheck = () => {
    setPhase('scanning');
    setTimeout(() => {
      const res = evaluateReadiness({
        mission,
        moodLevel: mood,
        answer1,
        answer2,
        usedVoice,
        voiceConfidence,
        cefrLevel: progress.cefrLevel,
      });
      setResult(res);
      setPhase('verdict');
      recordReadinessResult(res);
    }, 680);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Readiness check for ${mission.title}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
        className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-parchment-border bg-white shadow-tactile-dark"
      >
        {/* Minimal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-parchment-border px-6 py-5 sm:px-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
              Pre-session warm-up · {mission.cefr}
            </p>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink">{mission.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-subtle transition hover:bg-parchment-warm hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto px-6 py-6 sm:px-7">
          <AnimatePresence mode="wait">
            {phase === 'warmup' && (
              <motion.div
                key="warmup"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="space-y-5"
              >
                {/* Mood Scale */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">1. How comfortable do you feel speaking?</span>
                    <span className="text-ink-muted">
                      {MOOD_OPTIONS.find((m) => m.level === mood)?.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {MOOD_OPTIONS.map((m) => (
                      <button
                        key={m.level}
                        onClick={() => setMood(m.level)}
                        className={`rounded-xl border py-2 text-center transition ${
                          mood === m.level
                            ? 'border-forest bg-forest text-white'
                            : 'border-parchment-border bg-parchment text-ink-muted hover:text-ink'
                        }`}
                      >
                        <div className="font-mono text-xs font-semibold">{m.level}</div>
                        <div className="hidden text-[10px] opacity-85 sm:block">{m.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prompt 1 */}
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="text-xs font-medium text-ink">
                      2. {mission.readinessPrompt.question1}
                    </label>
                    <button
                      onClick={() => speakText(mission.readinessPrompt.question1)}
                      className="shrink-0 text-ink-subtle hover:text-forest"
                      title="Read aloud"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mb-2 text-[11px] text-ink-subtle">
                    {mission.readinessPrompt.starterHint1}
                  </p>
                  <div className="flex gap-2">
                    <input
                      value={answer1}
                      onChange={(e) => setAnswer1(e.target.value)}
                      placeholder="Type or speak one short sentence..."
                      className="flex-1 rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-forest focus:bg-white"
                    />
                    <button
                      onClick={() => handleMic(1)}
                      title="Record answer"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        listeningField === 1
                          ? 'border-editorialRed bg-editorialRed text-white'
                          : 'border-parchment-border bg-white text-forest hover:bg-emeraldMint-soft'
                      }`}
                    >
                      {listeningField === 1 ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Prompt 2 */}
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="text-xs font-medium text-ink">
                      3. Repeat this phrase:{' '}
                      <span className="font-editorial text-sm font-semibold">
                        “{mission.readinessPrompt.echoPhrase}”
                      </span>
                    </label>
                    <button
                      onClick={() => speakText(mission.readinessPrompt.echoPhrase, { rate: 0.9 })}
                      className="shrink-0 text-ink-subtle hover:text-forest"
                      title="Listen"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mb-2 text-[11px] text-ink-subtle">
                    {mission.readinessPrompt.echoTip}
                  </p>
                  <div className="flex gap-2">
                    <input
                      value={answer2}
                      onChange={(e) => setAnswer2(e.target.value)}
                      placeholder="Repeat aloud or type it here..."
                      className="flex-1 rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-forest focus:bg-white"
                    />
                    <button
                      onClick={() => handleMic(2)}
                      title="Speak phrase"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        listeningField === 2
                          ? 'border-editorialRed bg-editorialRed text-white'
                          : 'border-parchment-border bg-white text-forest hover:bg-emeraldMint-soft'
                      }`}
                    >
                      {listeningField === 2 ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {voiceNote && <p className="text-xs text-forest">{voiceNote}</p>}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-parchment-border pt-4">
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      onClick={fillExamples}
                      className="font-medium text-forest hover:underline"
                    >
                      Insert sample
                    </button>
                    <button onClick={onLaunch} className="text-ink-subtle hover:text-ink">
                      Skip warm-up
                    </button>
                  </div>
                  <button
                    onClick={runAICheck}
                    disabled={!answer1.trim() && !answer2.trim()}
                    className="tactile-btn rounded-full bg-forest px-5 py-2.5 text-sm text-white hover:bg-forest-light disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check readiness
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {phase === 'scanning' && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center"
              >
                <div className="mx-auto mb-4 h-1 w-32 overflow-hidden rounded-full bg-parchment-warm">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
                    className="h-full w-1/2 rounded-full bg-forest"
                  />
                </div>
                <p className="font-editorial text-xl font-medium text-ink">
                  Reviewing your warm-up…
                </p>
              </motion.div>
            )}

            {phase === 'verdict' && result && (
              <motion.div
                key="verdict"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="space-y-6"
              >
                <div className="flex flex-col gap-3 border-b border-parchment-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-forest">
                      {result.verdict === 'warming' ? 'Warming up' : 'Ready to begin'}
                    </p>
                    <p className="mt-1 font-editorial text-2xl font-medium text-ink">
                      {result.coachMessage}
                    </p>
                  </div>
                  <div className="shrink-0 font-mono text-4xl font-semibold text-forest">
                    {result.score}%
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Vocabulary', val: result.breakdown.vocabSpark },
                    { label: 'Sentence flow', val: result.breakdown.sentenceFlow },
                    { label: 'Voice courage', val: result.breakdown.voiceCourage },
                    { label: 'Comfort fit', val: result.breakdown.moodFit },
                  ].map((b) => (
                    <div key={b.label}>
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-ink-muted">{b.label}</span>
                        <span className="font-mono font-medium text-ink">{b.val}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-parchment-warm">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${b.val}%` }}
                          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                          className="h-full rounded-full bg-forest"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-ink-muted">{result.bonusTip}</p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-parchment-border pt-4">
                  <button
                    onClick={() => setPhase('warmup')}
                    className="text-xs font-medium text-ink-muted hover:text-ink"
                  >
                    Try warm-up again
                  </button>
                  <button
                    onClick={onLaunch}
                    className="tactile-btn rounded-full bg-forest px-6 py-2.5 text-sm text-white hover:bg-forest-light"
                  >
                    {result.verdict === 'warming' ? 'Continue anyway' : 'Start activity'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
