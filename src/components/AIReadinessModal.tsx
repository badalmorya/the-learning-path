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
      setVoiceNote('Type instead.');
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
      onError: () => {
        setListeningField(null);
        setVoiceNote('Type instead.');
      },
      onEnd: () => setListeningField(null),
    });
  };

  const fillExamples = () => {
    setAnswer1(mission.readinessPrompt.example1);
    setAnswer2(mission.readinessPrompt.echoPhrase);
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
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
        className="my-auto w-full max-w-lg rounded-3xl border border-parchment-border bg-white shadow-tactile-dark"
      >
        <div className="flex items-center justify-between border-b border-parchment-border px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              Quick warm-up
            </p>
            <h2 className="font-editorial text-xl font-medium text-ink">{mission.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-subtle hover:bg-parchment-warm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {phase === 'warmup' && (
              <motion.div
                key="warmup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ink-muted">1. Comfort</span>
                  <div className="flex gap-1.5">
                    {MOOD_OPTIONS.map((m) => (
                      <button
                        key={m.level}
                        onClick={() => setMood(m.level)}
                        title={m.label}
                        className={`h-8 w-8 rounded-full border font-mono text-xs font-medium ${
                          mood === m.level
                            ? 'border-forest bg-forest text-white'
                            : 'border-parchment-border bg-parchment text-ink-muted'
                        }`}
                      >
                        {m.level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label className="text-xs font-medium text-ink">
                      2. {mission.readinessPrompt.question1}
                    </label>
                    <button
                      onClick={() => speakText(mission.readinessPrompt.question1)}
                      className="text-ink-subtle hover:text-forest"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={answer1}
                      onChange={(e) => setAnswer1(e.target.value)}
                      placeholder="Short answer…"
                      className="flex-1 rounded-xl border border-parchment-border bg-parchment px-3.5 py-2 text-sm outline-none focus:border-forest focus:bg-white"
                    />
                    <button
                      onClick={() => handleMic(1)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        listeningField === 1
                          ? 'border-editorialRed bg-editorialRed text-white'
                          : 'border-parchment-border bg-white text-forest'
                      }`}
                    >
                      {listeningField === 1 ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label className="text-xs font-medium text-ink">
                      3. Say: “{mission.readinessPrompt.echoPhrase}”
                    </label>
                    <button
                      onClick={() => speakText(mission.readinessPrompt.echoPhrase, { rate: 0.9 })}
                      className="text-ink-subtle hover:text-forest"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={answer2}
                      onChange={(e) => setAnswer2(e.target.value)}
                      placeholder="Repeat or type…"
                      className="flex-1 rounded-xl border border-parchment-border bg-parchment px-3.5 py-2 text-sm outline-none focus:border-forest focus:bg-white"
                    />
                    <button
                      onClick={() => handleMic(2)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        listeningField === 2
                          ? 'border-editorialRed bg-editorialRed text-white'
                          : 'border-parchment-border bg-white text-forest'
                      }`}
                    >
                      {listeningField === 2 ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {voiceNote && <p className="text-xs text-ink-subtle">{voiceNote}</p>}

                <div className="flex items-center justify-between border-t border-parchment-border pt-4">
                  <div className="flex gap-4 text-xs">
                    <button onClick={fillExamples} className="font-medium text-forest hover:underline">
                      Example
                    </button>
                    <button onClick={onLaunch} className="text-ink-subtle hover:text-ink">
                      Skip
                    </button>
                  </div>
                  <button
                    onClick={runAICheck}
                    disabled={!answer1.trim() && !answer2.trim()}
                    className="tactile-btn rounded-full bg-forest px-5 py-2 text-sm text-white disabled:opacity-40"
                  >
                    Check <ArrowRight className="h-4 w-4" />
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
                className="py-10 text-center"
              >
                <div className="mx-auto mb-3 h-1 w-28 overflow-hidden rounded-full bg-parchment-warm">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
                    className="h-full w-1/2 rounded-full bg-forest"
                  />
                </div>
                <p className="text-sm text-ink-muted">Checking…</p>
              </motion.div>
            )}

            {phase === 'verdict' && result && (
              <motion.div
                key="verdict"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5 text-center"
              >
                <div className="py-2">
                  <div className="font-mono text-5xl font-semibold text-forest">{result.score}%</div>
                  <p className="mt-1 font-editorial text-xl font-medium text-ink">
                    {result.verdict === 'warming' ? 'Almost ready' : 'Ready to start'}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-3 border-y border-parchment-border py-4 text-center">
                  {[
                    { label: 'Vocab', val: result.breakdown.vocabSpark },
                    { label: 'Flow', val: result.breakdown.sentenceFlow },
                    { label: 'Voice', val: result.breakdown.voiceCourage },
                    { label: 'Mood', val: result.breakdown.moodFit },
                  ].map((b) => (
                    <div key={b.label}>
                      <div className="font-mono text-sm font-semibold text-ink">{b.val}%</div>
                      <div className="text-[10px] text-ink-subtle">{b.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setPhase('warmup')}
                    className="text-xs font-medium text-ink-muted hover:text-ink"
                  >
                    Retry
                  </button>
                  <button
                    onClick={onLaunch}
                    className="tactile-btn rounded-full bg-forest px-6 py-2.5 text-sm text-white"
                  >
                    Start <ArrowRight className="h-4 w-4" />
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
