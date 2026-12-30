import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  KeyRound,
  Lock,
  LockOpen,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AppRoute } from '../types';
import { ESCAPE_ROOM_STAGES } from '../data/gamesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { sfx } from '../utils/audio';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface EscapeRoomPageProps {
  onNavigate: (r: AppRoute) => void;
}

export const EscapeRoomPage: React.FC<EscapeRoomPageProps> = ({ onNavigate }) => {
  const { progress, markGamePlayed } = useProgress();
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [stageIdx, setStageIdx] = useState(0);
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [escaped, setEscaped] = useState(false);
  const [listening, setListening] = useState(false);

  const stage = ESCAPE_ROOM_STAGES[stageIdx];
  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'escape')!;

  const submitAnswer = (raw?: string) => {
    const val = (raw ?? input).trim().toLowerCase().replace(/[^a-z\s]/g, '');
    if (!val) return;
    const matched = stage.acceptedAnswers.some(
      (a) => val === a || val.includes(a)
    );
    if (matched) {
      sfx.unlock(progress.soundEnabled);
      setFeedback({ ok: true, msg: 'Lock opened! Speak the prompt aloud before entering the next room!' });
      if (stageIdx + 1 >= ESCAPE_ROOM_STAGES.length) {
        setTimeout(() => {
          setEscaped(true);
          markGamePlayed('escape-library', 140, 'The Locked Library Escape Room', {
            source: 'escape',
            title: 'Locked Library Escape Room',
            level: progress.cefrLevel,
            vocabulary: 4.0,
            grammar: 3.5,
            pronunciation: 4.0,
            interaction: 4.5,
          });
        }, 700);
      } else {
        setTimeout(() => {
          setStageIdx((i) => i + 1);
          setInput('');
          setShowHint(false);
          setFeedback(null);
        }, 900);
      }
    } else {
      sfx.wrong(progress.soundEnabled);
      setFeedback({ ok: false, msg: 'That lock did not turn — check the clue or toggle a Hint!' });
    }
  };

  const handleVoiceUnlock = () => {
    if (listening) return;
    if (!isSpeechRecognitionSupported()) {
      setFeedback({ ok: false, msg: 'Microphone unavailable — type the secret word below!' });
      return;
    }
    setListening(true);
    startListening({
      onResult: (transcript) => {
        setListening(false);
        setInput(transcript);
        submitAnswer(transcript);
      },
      onError: (msg) => {
        setListening(false);
        setFeedback({ ok: false, msg });
      },
      onEnd: () => setListening(false),
    });
  };

  const restart = () => {
    setStageIdx(0);
    setInput('');
    setShowHint(false);
    setFeedback(null);
    setEscaped(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('games')}
          className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Games Arcade
        </button>

        <div className="flex rounded-full border border-forest/15 bg-white p-1">
          <button
            onClick={() => setViewMode('native')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'native' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
            }`}
          >
            Native 4-Room Escape
          </button>
          <button
            onClick={() => setViewMode('genially')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'genially' ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
            }`}
          >
            <ExternalLink className="h-3 w-3" />
            Genially Original
          </button>
        </div>
      </div>

      {viewMode === 'genially' ? (
        <GeniallyEmbed resource={geniallyRes} onSwitchNative={() => setViewMode('native')} />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-forest/20 bg-forest-deep text-parchment shadow-tactile-dark">
          {/* Header Banner */}
          <div className="relative h-52 overflow-hidden sm:h-60">
            <img
              src="/assets/game-escape.jpg"
              alt="The Locked Library of Oakridge"
              className="h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
              <div>
                <span className="pill-badge mb-2 bg-emeraldMint/20 text-emeraldMint">
                  Quest · Escape Room
                </span>
                <h1 className="font-editorial text-2xl font-bold sm:text-4xl">
                  The Locked Library of Oakridge
                </h1>
              </div>

              {/* 4 Lock Progress Dots */}
              <div className="flex items-center gap-2">
                {ESCAPE_ROOM_STAGES.map((st, idx) => {
                  const unlocked = escaped || idx < stageIdx;
                  const current = !escaped && idx === stageIdx;
                  return (
                    <div
                      key={st.id}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-xs font-bold transition ${
                        unlocked
                          ? 'border-emeraldMint bg-emeraldMint text-forest-deep'
                          : current
                          ? 'border-storyAmber bg-storyAmber/20 text-storyAmber'
                          : 'border-white/20 bg-white/5 text-white/40'
                      }`}
                    >
                      {unlocked ? <LockOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {escaped ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emeraldMint text-forest-deep shadow-btn-emerald">
                  <KeyRound className="h-8 w-8" />
                </div>
                <h2 className="font-editorial text-3xl font-bold text-emeraldMint">
                  You Escaped the Library!
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-parchment/80">
                  All 4 locks cracked through English clues, grammar, idioms, and courageous speaking.
                  Share your final victory sentence aloud: <em>"We escaped because we worked together!"</em>
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={restart}
                    className="tactile-btn rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm text-parchment hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Replay Quest
                  </button>
                  <button
                    onClick={() => onNavigate('jumanji')}
                    className="tactile-btn rounded-2xl bg-storyAmber px-6 py-3 text-sm text-forest-deep shadow-btn-amber"
                  >
                    Next: Jumanji Safari →
                  </button>
                </div>
              </div>
            ) : (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-storyAmber">
                      Room 0{stage.number} of 04 · {stage.title}
                    </span>
                    <button
                      onClick={() => speakText(`${stage.clueText} ${stage.riddle}`)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-parchment hover:bg-white/20"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-emeraldMint" />
                      Read Clue
                    </button>
                  </div>

                  <div className="rounded-2xl border border-storyAmber/30 bg-[#1B3A33] p-5">
                    <div className="mb-1 text-xs font-bold uppercase tracking-wider text-storyAmber">
                      {stage.clueTitle}
                    </div>
                    <p className="text-sm leading-relaxed text-parchment/90 sm:text-base">
                      {stage.clueText}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emeraldMint/25 bg-white/5 p-4 text-xs">
                    <div className="mb-1 font-bold uppercase tracking-wider text-emeraldMint">
                      Team Speaking Challenge
                    </div>
                    <p className="text-parchment/85">{stage.speakingPrompt}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-5 lg:col-span-5">
                  <div>
                    <h2 className="font-editorial text-xl font-bold text-parchment">
                      {stage.riddle}
                    </h2>
                    <div className="mt-4 flex gap-2">
                      <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && submitAnswer()}
                        placeholder="Type secret code word..."
                        className="flex-1 rounded-xl border border-white/20 bg-forest-deep px-4 py-3 font-mono text-sm font-bold text-emeraldMint placeholder:text-white/30 outline-none focus:border-emeraldMint"
                      />
                      <button
                        onClick={handleVoiceUnlock}
                        title="Speak the password aloud"
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
                          listening
                            ? 'animate-pulse bg-editorialRed text-white'
                            : 'bg-emeraldMint text-forest-deep'
                        }`}
                      >
                        {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                      </button>
                    </div>

                    <button
                      onClick={() => submitAnswer()}
                      className="tactile-btn mt-3 w-full rounded-xl bg-emeraldMint px-4 py-3 text-sm text-forest-deep shadow-btn-emerald"
                    >
                      <Sparkles className="h-4 w-4" />
                      Turn the Lock
                    </button>

                    {feedback && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs font-semibold ${
                          feedback.ok
                            ? 'bg-emeraldMint/20 text-emeraldMint'
                            : 'bg-editorialRed/25 text-[#FFB4AE]'
                        }`}
                      >
                        {feedback.ok && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                        <span>{feedback.msg}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3">
                    <button
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-storyAmber hover:underline"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {showHint ? 'Hide hint' : 'Need a clue hint?'}
                    </button>
                    {showHint && (
                      <p className="mt-1.5 text-xs text-parchment/75">{stage.displayHint}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
