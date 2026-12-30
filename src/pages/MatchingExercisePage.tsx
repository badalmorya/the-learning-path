import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Info,
  Mic,
  MicOff,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AppRoute, MatchingItem } from '../types';
import { MATCHING_PACKS } from '../data/exercisesData';
import { GENIALLY_RESOURCES } from '../data/geniallyLinks';
import { useProgress } from '../context/ProgressContext';
import { sfx } from '../utils/audio';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech';
import { GeniallyEmbed } from '../components/GeniallyEmbed';

interface MatchingExercisePageProps {
  onNavigate: (r: AppRoute) => void;
}

export const MatchingExercisePage: React.FC<MatchingExercisePageProps> = ({ onNavigate }) => {
  const { progress, markExerciseComplete, awardXp } = useProgress();
  const [packIndex, setPackIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'native' | 'genially'>('native');
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [dragItemId, setDragItemId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [spokenSentence, setSpokenSentence] = useState('');
  const [listening, setListening] = useState(false);
  const [micNote, setMicNote] = useState('');
  const [bonusAwarded, setBonusAwarded] = useState(false);

  const pack = MATCHING_PACKS[packIndex];
  const geniallyRes = GENIALLY_RESOURCES.find((r) => r.kind === 'matching')!;

  const shuffledItems = useMemo(() => {
    const arr = [...pack.items];
    // deterministic pleasing mix matching screenshot feel
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 5 + 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pack.id, pack.items]);

  const unplacedItems = shuffledItems.filter((item) => !placements[item.id]);
  const totalPlaced = Object.keys(placements).length;
  const correctCount = pack.items.filter((item) => placements[item.id] === item.categoryId).length;
  const allCorrect = totalPlaced === pack.items.length && correctCount === pack.items.length;

  const switchPack = (idx: number) => {
    setPackIndex(idx);
    setPlacements({});
    setSelectedItemId(null);
    setChecked(false);
    setSpokenSentence('');
    setMicNote('');
    setBonusAwarded(false);
    sfx.click(progress.soundEnabled);
  };

  const assignItem = (itemId: string, categoryId: string) => {
    setPlacements((prev) => ({ ...prev, [itemId]: categoryId }));
    setSelectedItemId(null);
    setChecked(false);
    sfx.click(progress.soundEnabled);
  };

  const removeItem = (itemId: string) => {
    setPlacements((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
    setChecked(false);
    sfx.click(progress.soundEnabled);
  };

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === pack.items.length && totalPlaced === pack.items.length) {
      markExerciseComplete(`matching:${pack.id}`, pack.xpReward, `Completed ${pack.title}`, {
        source: 'matching',
        title: pack.title,
        level: pack.level,
        vocabulary: 4.5,
        grammar: 3.5,
        pronunciation: spokenSentence ? 4.0 : 3.5,
        interaction: 3.5,
      });
    } else {
      sfx.wrong(progress.soundEnabled);
    }
  };

  const handleReset = () => {
    setPlacements({});
    setSelectedItemId(null);
    setChecked(false);
    sfx.click(progress.soundEnabled);
  };

  const handleSpeakBonus = () => {
    if (listening) return;
    setMicNote('');
    if (!isSpeechRecognitionSupported()) {
      setMicNote('Voice mic is unavailable in this browser — type your sentence below and submit!');
      return;
    }
    setListening(true);
    startListening({
      onInterim: (txt) => setSpokenSentence(txt),
      onResult: (transcript) => {
        setSpokenSentence(transcript);
        setListening(false);
        if (!bonusAwarded && transcript.split(/\s+/).length >= 4) {
          setBonusAwarded(true);
          awardXp(25, 'Spoke your habit justification aloud!', 2);
        }
      },
      onError: (msg) => {
        setMicNote(msg);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
  };

  const submitTypedJustification = () => {
    if (spokenSentence.trim().split(/\s+/).length >= 5 && !bonusAwarded) {
      setBonusAwarded(true);
      awardXp(20, 'Submitted oral justification sentence!', 2);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('exercises')}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest hover:bg-parchment-warm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exercises
          </button>
          <div className="flex flex-wrap gap-1.5">
            {MATCHING_PACKS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => switchPack(idx)}
                className={`focus-ring rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  idx === packIndex
                    ? 'bg-forest text-emeraldMint'
                    : 'border border-parchment-border bg-parchment-card text-ink-muted hover:text-forest'
                }`}
              >
                {p.title} ({p.level})
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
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
                <Sparkles className="h-3.5 w-3.5 text-emeraldMint-deep" />
                Back to Native Board
              </>
            )}
          </button>
        </div>
      </div>

      {viewMode === 'genially' ? (
        <GeniallyEmbed resource={geniallyRes} onSwitchNative={() => setViewMode('native')} />
      ) : (
        /* Signature Deep-Teal Outer Frame matching Genially Screenshot #1 */
        <div className="rounded-[2rem] bg-[#1E3A34] p-4 shadow-tactile-dark sm:p-7">
          {/* Title Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 px-1 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5AF5A3] font-mono text-lg font-bold text-[#14302A]">
                i
              </div>
              <h1 className="font-sans text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
                {pack.title}:{' '}
                <span className="font-medium text-white/85">{pack.instruction}</span>
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-bold text-[#5AF5A3]">
                {totalPlaced}/{pack.items.length} placed
              </span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Crisp White Inner Board */}
          <div className="rounded-[1.75rem] bg-white p-4 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: 4 Category Drop Rows */}
              <div className="space-y-4 lg:col-span-7">
                {pack.categories.map((cat) => {
                  const placedHere = pack.items.filter((i) => placements[i.id] === cat.id);
                  return (
                    <div
                      key={cat.id}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const id = e.dataTransfer.getData('text/plain') || dragItemId;
                        if (id) assignItem(id, cat.id);
                        setDragItemId(null);
                      }}
                      onClick={() => {
                        if (selectedItemId) assignItem(selectedItemId, cat.id);
                      }}
                      className={`flex flex-col items-stretch gap-3 rounded-2xl border-b border-slate-100 pb-4 transition sm:flex-row sm:items-center ${
                        selectedItemId ? 'cursor-pointer hover:bg-emeraldMint-soft/30' : ''
                      }`}
                    >
                      <div className="flex shrink-0 items-center justify-between gap-3 sm:w-52">
                        <div>
                          <div className="text-base font-extrabold text-[#16302B]">{cat.title}</div>
                          <div className="text-[11px] font-medium text-slate-400">{cat.subtitle}</div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (selectedItemId) assignItem(selectedItemId, cat.id);
                          }}
                          title="Tap a card on the right, then tap + to place here"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                            selectedItemId
                              ? 'animate-pulse-soft bg-[#5AF5A3] text-[#122D27] shadow-md'
                              : 'bg-[#5AF5A3] text-[#122D27]'
                          }`}
                        >
                          <Plus className="h-5 w-5 stroke-[2.5]" />
                        </button>
                      </div>

                      {/* Drop Zone */}
                      <div
                        className={`flex min-h-[76px] flex-1 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-2.5 transition ${
                          selectedItemId
                            ? 'border-[#5AF5A3] bg-[#F2FEF7]'
                            : 'border-slate-200 bg-[#F3F5F4]'
                        }`}
                      >
                        {placedHere.length === 0 && (
                          <span className="px-2 text-xs font-medium text-slate-400">
                            Drop or click to add 3 cards here
                          </span>
                        )}
                        {placedHere.map((item: MatchingItem) => {
                          const isCorrect = item.categoryId === cat.id;
                          return (
                            <motion.button
                              layout
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              key={item.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                removeItem(item.id);
                              }}
                              title="Click to return card to tray"
                              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold shadow-sm transition hover:scale-[1.02] ${
                                checked
                                  ? isCorrect
                                    ? 'border-emeraldMint-deep bg-emeraldMint-soft text-forest'
                                    : 'border-editorialRed bg-editorialRed-soft text-editorialRed-deep'
                                  : 'border-slate-200 bg-white text-forest'
                              }`}
                            >
                              <span className="text-lg">{item.emoji}</span>
                              <span>{item.label}</span>
                              {checked &&
                                (isCorrect ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emeraldMint-deep" />
                                ) : (
                                  <XCircle className="h-3.5 w-3.5 text-editorialRed" />
                                ))}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: 3x4 Card Pool matching screenshot grid */}
              <div className="flex flex-col lg:col-span-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Habit Cards ({unplacedItems.length} left)
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    Drag or click → click +
                  </span>
                </div>

                {unplacedItems.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emeraldMint bg-emeraldMint-soft/40 p-6 text-center">
                    <CheckCircle2 className="mb-2 h-10 w-10 text-emeraldMint-deep" />
                    <div className="font-editorial text-lg font-bold text-forest">
                      All cards placed!
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      Hit <strong>Check My Matches</strong> below to verify and earn XP.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {unplacedItems.map((item) => {
                      const active = selectedItemId === item.id;
                      return (
                        <button
                          key={item.id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', item.id);
                            setDragItemId(item.id);
                            setSelectedItemId(item.id);
                          }}
                          onClick={() => {
                            setSelectedItemId(active ? null : item.id);
                            sfx.click(progress.soundEnabled);
                          }}
                          className={`group flex flex-col items-center overflow-hidden rounded-2xl border-2 p-2 text-center transition hover:-translate-y-0.5 ${
                            active
                              ? 'border-[#16302B] bg-emeraldMint-soft ring-2 ring-[#5AF5A3]'
                              : 'border-slate-100 bg-white shadow-sm hover:border-emeraldMint'
                          }`}
                        >
                          <div
                            className="flex aspect-[4/3] w-full items-center justify-center rounded-xl text-3xl transition group-hover:scale-105 sm:text-4xl"
                            style={{ backgroundColor: item.color }}
                          >
                            {item.emoji}
                          </div>
                          <span className="mt-1.5 line-clamp-1 text-[11px] font-extrabold text-[#1B2420] sm:text-xs">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Check Action */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    onClick={handleCheck}
                    disabled={totalPlaced === 0}
                    className="tactile-btn focus-ring flex-1 rounded-2xl bg-[#16302B] px-5 py-3 text-sm text-[#5AF5A3] shadow-btn-forest disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Check My Matches
                  </button>
                  <button
                    onClick={() => speakText(pack.speakingPrompt)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-forest hover:bg-slate-100"
                    title="Hear speaking prompt aloud"
                  >
                    <Volume2 className="h-4 w-4 text-emeraldMint-deep" />
                    Hear Task
                  </button>
                </div>

                {checked && (
                  <div
                    className={`mt-4 rounded-2xl border p-3.5 text-xs ${
                      allCorrect
                        ? 'border-emeraldMint-deep/30 bg-emeraldMint-soft text-forest'
                        : 'border-storyAmber/40 bg-storyAmber-soft text-ink'
                    }`}
                  >
                    <div className="font-bold">
                      {allCorrect
                        ? `Perfect score! ${correctCount}/${pack.items.length} matched correctly! 🎉`
                        : `${correctCount} of ${pack.items.length} right — tap any red card to move it and try again!`}
                    </div>
                    {allCorrect && (
                      <p className="mt-1 text-[11px] text-ink-muted">
                        Example: <em>"{pack.items[0].speakingStarter}"</em>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Speaking Bonus Strip */}
            <div className="mt-6 rounded-2xl border border-emeraldMint-deep/25 bg-[#F4FCF7] p-4 sm:p-5">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <div className="mb-1 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emeraldMint-deep">
                    <Mic className="h-4 w-4" />
                    Speak & Justify Bonus (+25 XP)
                  </div>
                  <p className="text-sm font-semibold text-forest">{pack.speakingPrompt}</p>
                  {micNote && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-editorialRed">
                      <Info className="h-3.5 w-3.5" /> {micNote}
                    </p>
                  )}
                </div>

                <div className="flex flex-1 flex-wrap items-center gap-2 lg:max-w-md">
                  <input
                    value={spokenSentence}
                    onChange={(e) => setSpokenSentence(e.target.value)}
                    placeholder="Speak or type: I put yoga under mind at peace because..."
                    className="min-w-[200px] flex-1 rounded-xl border border-emeraldMint-deep/30 bg-white px-3.5 py-2.5 text-xs text-ink outline-none focus:border-emeraldMint-deep"
                  />
                  <button
                    onClick={handleSpeakBonus}
                    className={`focus-ring inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                      listening
                        ? 'animate-pulse bg-editorialRed text-white'
                        : 'bg-[#16302B] text-[#5AF5A3]'
                    }`}
                  >
                    {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    {listening ? 'Listening...' : 'Speak'}
                  </button>
                  <button
                    onClick={submitTypedJustification}
                    disabled={bonusAwarded || spokenSentence.trim().split(/\s+/).length < 5}
                    className="rounded-xl bg-emeraldMint px-3.5 py-2.5 text-xs font-bold text-forest-deep disabled:opacity-45"
                  >
                    {bonusAwarded ? 'Bonus Claimed!' : 'Submit'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
