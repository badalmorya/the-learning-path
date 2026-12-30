import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AppRoute } from '../types';
import { STORY_ENDING_IDS, STORY_NODES } from '../data/exercisesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { sfx } from '../utils/audio';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface StoryExercisePageProps {
  onNavigate: (r: AppRoute) => void;
}

export const StoryExercisePage: React.FC<StoryExercisePageProps> = ({ onNavigate }) => {
  const { progress, unlockStoryEnding, awardXp } = useProgress();
  const [nodeId, setNodeId] = useState('start');
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [showVocab, setShowVocab] = useState(false);
  const [listening, setListening] = useState(false);
  const [heardText, setHeardText] = useState('');
  const [storyLog, setStoryLog] = useState<string[]>(['start']);

  const node = STORY_NODES[nodeId];
  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'story')!;

  const chooseBranch = (nextId: string) => {
    sfx.click(progress.soundEnabled);
    setNodeId(nextId);
    setHeardText('');
    setShowVocab(false);
    setStoryLog((prev) => [...prev, nextId]);
    const nextNode = STORY_NODES[nextId];
    if (nextNode?.isEnding && nextNode.endingId) {
      unlockStoryEnding(nextNode.endingId, 110, nextNode.title);
    }
  };

  const restartStory = () => {
    setNodeId('start');
    setStoryLog(['start']);
    setHeardText('');
    setShowVocab(false);
    sfx.click(progress.soundEnabled);
  };

  const handleVoiceChoice = () => {
    if (listening) return;
    if (!isSpeechRecognitionSupported()) {
      setHeardText('Voice input unavailable here — tap a sparkle button to choose!');
      return;
    }
    setListening(true);
    setHeardText('Listening... say your choice or reason aloud!');
    startListening({
      onResult: (transcript) => {
        setListening(false);
        setHeardText(`You said: "${transcript}"`);
        if (node.isEnding) {
          awardXp(25, 'Shared your story ending reflection aloud!', 2);
          return;
        }
        const low = transcript.toLowerCase();
        const match = node.choices.find((c) =>
          c.spokenKeywords.some((kw) => low.includes(kw))
        );
        if (match) {
          setTimeout(() => chooseBranch(match.nextNodeId), 650);
        }
      },
      onError: (msg) => {
        setListening(false);
        setHeardText(msg);
      },
      onEnd: () => setListening(false),
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('exercises')}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exercises
          </button>
          <span className="pill-badge bg-storyAmber-soft text-storyAmber-deep">
            <KeyRound className="h-3.5 w-3.5" />
            Endings Unlocked: {progress.storyEndingsUnlocked.length}/{STORY_ENDING_IDS.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={restartStory}
            className="inline-flex items-center gap-1 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart Story
          </button>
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
                <Sparkles className="h-3.5 w-3.5 text-storyAmber-deep" />
                Back to Storybook
              </>
            )}
          </button>
        </div>
      </div>

      {viewMode === 'genially' ? (
        <GeniallyEmbed resource={geniallyRes} onSwitchNative={() => setViewMode('native')} />
      ) : (
        <div className="space-y-6">
          {/* Full-bleed Illustrated Storybook Stage matching Genially Screenshot #3 */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.4 }}
              className={`relative min-h-[520px] overflow-hidden rounded-[2rem] border-2 border-[#E1D2B8] bg-gradient-to-br shadow-tactile sm:min-h-[560px] ${node.gradient}`}
            >
              {/* Full-bleed 3D Clay Artwork */}
              <img
                src={node.image}
                alt={node.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Soft readability scrim — keeps right-side character clear! */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#F9EEDB]/95 via-[#F9EEDB]/72 to-transparent sm:via-[#F9EEDB]/50"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#F7E8CF]/92 via-transparent to-[#F7E8CF]/30"
              />

              {/* Top Controls inside stage */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-5 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B2A1A]/15 bg-[#FFF9ED]/90 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#3B2A1A] backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-storyAmber-deep" />
                  <span>{node.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => speakText(`${node.narrative} ${node.prompt}`, { rate: 0.93 })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2A1A]/85 px-3.5 py-1.5 text-xs font-bold text-[#FFF9ED] backdrop-blur transition hover:bg-[#3B2A1A]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-emeraldMint" />
                    Narrate
                  </button>
                  <button
                    onClick={() => setShowVocab((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3B2A1A]/20 bg-[#FFF9ED]/90 px-3.5 py-1.5 text-xs font-bold text-[#3B2A1A] backdrop-blur hover:bg-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Vocab ({node.vocab.length})
                  </button>
                </div>
              </div>

              {/* Narrative + Choice Overlay */}
              <div className="relative z-10 flex flex-col justify-between p-5 pt-2 sm:max-w-[66%] sm:p-8 sm:pt-4">
                <div>
                  <h1 className="font-editorial text-2xl font-bold text-[#332214] sm:text-3xl">
                    {node.title}
                  </h1>
                  <p className="mt-4 font-sans text-lg font-medium italic leading-relaxed text-[#3D2A18] sm:text-xl">
                    {node.narrative}
                  </p>
                </div>

                {/* Vocabulary Drawer */}
                {showVocab && (
                  <div className="mt-4 grid gap-2 rounded-2xl border border-[#3B2A1A]/15 bg-[#FFFBF2]/95 p-3.5 backdrop-blur sm:grid-cols-2">
                    {node.vocab.map((v) => (
                      <div key={v.word} className="text-xs">
                        <strong className="text-forest">{v.word}</strong> — {v.meaning}
                        <div className="mt-0.5 italic text-ink-subtle">"{v.example}"</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Decision Bubble matching Genially pill buttons */}
                <div className="mt-8 rounded-[2rem] border border-[#3B2A1A]/10 bg-[#FAF0DC]/90 p-5 shadow-md backdrop-blur-md sm:p-6">
                  <div className="font-editorial text-xl font-extrabold text-[#332214] sm:text-2xl">
                    {node.prompt}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#5A4430]">
                    Speaking Mission: {node.speakingTask}
                  </p>

                  {node.isEnding ? (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="pill-badge bg-emeraldMint-soft text-forest">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emeraldMint-deep" />
                        Ending Badge: {node.endingBadge}
                      </span>
                      <button
                        onClick={handleVoiceChoice}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2A1A] px-5 py-2.5 text-xs font-bold text-[#FFF9ED]"
                      >
                        {listening ? <MicOff className="h-4 w-4 animate-pulse" /> : <Mic className="h-4 w-4 text-emeraldMint" />}
                        {listening ? 'Listening...' : 'Speak Reflection (+25 XP)'}
                      </button>
                      <button
                        onClick={restartStory}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#6BA0A8] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#578C94]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Try Another Ending
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      <div className="flex flex-wrap gap-3">
                        {node.choices.map((ch) => (
                          <button
                            key={ch.id}
                            onClick={() => chooseBranch(ch.nextNodeId)}
                            className="focus-ring group inline-flex items-center gap-2.5 rounded-full bg-[#77A6AE] px-5 py-3 text-left text-sm font-bold text-[#142326] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#62959E] hover:text-white"
                          >
                            <Sparkles className="h-4 w-4 shrink-0 text-[#FFF5DC] transition group-hover:rotate-12" />
                            <span>{ch.label}</span>
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={handleVoiceChoice}
                        className={`inline-flex items-center gap-1.5 rounded-full border border-[#3B2A1A]/20 px-3.5 py-1.5 text-xs font-bold transition ${
                          listening
                            ? 'animate-pulse bg-editorialRed text-white'
                            : 'bg-white/80 text-[#3B2A1A] hover:bg-white'
                        }`}
                      >
                        {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                        {listening ? 'Listening for your choice...' : 'Or speak your choice aloud'}
                      </button>
                    </div>
                  )}

                  {heardText && (
                    <p className="mt-2.5 text-xs font-bold text-forest">{heardText}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 4-Ending Progress Tracker */}
          <div className="paper-surface rounded-3xl p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-lg font-bold text-forest">
                Adventure Ending Map ({progress.storyEndingsUnlocked.length}/4 discovered)
              </h2>
              <span className="font-mono text-[11px] text-ink-subtle">
                Path taken: {storyLog.map((s) => STORY_NODES[s]?.title).join(' → ')}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { id: 'music-room', title: 'The Secret Music Room', clue: 'Door → Piano' },
                { id: 'time-vault', title: 'The Time-Capsule Vault', clue: 'Door → Lantern' },
                { id: 'rooftop-observatory', title: 'Rooftop Observatory', clue: 'Spin Key → Roof' },
                { id: 'garden-detour', title: 'Courtyard Map-Makers', clue: 'Spin Key → Garden' },
              ].map((end) => {
                const unlocked = progress.storyEndingsUnlocked.includes(end.id);
                return (
                  <div
                    key={end.id}
                    className={`rounded-2xl border p-3.5 ${
                      unlocked
                        ? 'border-emeraldMint-deep/35 bg-emeraldMint-soft/60'
                        : 'border-dashed border-parchment-border bg-parchment-warm/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest">
                        {unlocked ? end.title : 'Locked Ending'}
                      </span>
                      {unlocked ? (
                        <CheckCircle2 className="h-4 w-4 text-emeraldMint-deep" />
                      ) : (
                        <KeyRound className="h-3.5 w-3.5 text-ink-subtle" />
                      )}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-ink-subtle">{end.clue}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
