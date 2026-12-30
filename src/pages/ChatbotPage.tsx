import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  Download,
  KeyRound,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Settings2,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { AppRoute, CEFRLevel, ChatMessage, ChatSituation, RubricReport } from '../types';
import { CHAT_SITUATIONS } from '../data/chatbotData';
import { useProgress } from '../context/ProgressContext';
import {
  analyzeSingleTurn,
  buildRubricReport,
  callOptionalGemini,
  generateBotReply,
} from '../utils/rubricEngine';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech';
import { sfx } from '../utils/audio';

interface ChatbotPageProps {
  onNavigate: (r: AppRoute) => void;
}

type Stage = 1 | 2 | 3 | 4 | 5;

const STAGE_META: { id: Stage; label: string }[] = [
  { id: 1, label: 'Real Situation' },
  { id: 2, label: 'Language Support' },
  { id: 3, label: 'Choice' },
  { id: 4, label: 'Conversation' },
  { id: 5, label: 'Feedback' },
];

export const ChatbotPage: React.FC<ChatbotPageProps> = ({ onNavigate }) => {
  const { progress, setCefrLevel, recordChatSession } = useProgress();
  const [stage, setStage] = useState<Stage>(1);
  const [situation, setSituation] = useState<ChatSituation>(CHAT_SITUATIONS[0]);
  const [selectedApproachId, setSelectedApproachId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('');
  const [speechRate, setSpeechRate] = useState(0.95);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [report, setReport] = useState<RubricReport | null>(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [geminiKey, setGeminiKey] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem('tlp-gemini-key') ?? '';
    } catch {
      return '';
    }
  });
  const [tempKey, setTempKey] = useState(geminiKey);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const userTurnCount = messages.filter((m) => m.role === 'user').length;

  const chooseSituation = (sit: ChatSituation) => {
    setSituation(sit);
    setSelectedApproachId(null);
    setMessages([]);
    setReport(null);
    setStage(2);
    sfx.click(progress.soundEnabled);
  };

  const startConversation = (approachId: string, starterLine: string) => {
    setSelectedApproachId(approachId);
    const opening = situation.openingLines[progress.cefrLevel];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const botMsg: ChatMessage = {
      id: `m-${Date.now()}-0`,
      role: 'bot',
      text: opening,
      timestamp: now,
    };
    setMessages([botMsg]);
    setDraft(starterLine);
    setReport(null);
    setStage(4);
    if (autoSpeak) speakText(opening, { rate: speechRate });
  };

  const sendMessage = async (textOverride?: string, usedVoice = false, confidence?: number) => {
    const clean = (textOverride ?? draft).trim();
    if (!clean || thinking) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const turnFeedback = analyzeSingleTurn(clean, situation);
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}-u`,
      role: 'user',
      text: clean,
      timestamp: now,
      usedVoice,
      confidence,
      turnFeedback,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setVoiceStatus('');
    setThinking(true);
    sfx.click(progress.soundEnabled);

    const nextUserCount = userTurnCount + 1;
    let replyText: string | null = null;
    if (geminiKey.trim()) {
      replyText = await callOptionalGemini(
        geminiKey.trim(),
        situation,
        messages,
        clean,
        progress.cefrLevel
      );
    }
    if (!replyText) {
      await new Promise((r) => setTimeout(r, 480));
      replyText = generateBotReply(clean, situation, nextUserCount);
    }

    const botMsg: ChatMessage = {
      id: `m-${Date.now()}-b`,
      role: 'bot',
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, botMsg]);
    setThinking(false);
    if (autoSpeak) speakText(replyText, { rate: speechRate });
  };

  const handleMic = () => {
    if (listening) return;
    if (!isSpeechRecognitionSupported()) {
      setVoiceStatus('Microphone speech recognition is not supported in this browser — type your message below!');
      return;
    }
    setListening(true);
    setVoiceStatus('Listening... speak naturally in English!');
    startListening({
      onInterim: (t) => setDraft(t),
      onResult: (transcript, confidence) => {
        setListening(false);
        setVoiceStatus(`Captured (${Math.round(confidence * 100)}% clarity) — review or hit Send!`);
        setDraft(transcript);
        sendMessage(transcript, true, confidence);
      },
      onError: (msg) => {
        setListening(false);
        setVoiceStatus(msg);
      },
      onEnd: () => setListening(false),
    });
  };

  const finishAndEvaluate = () => {
    const rep = buildRubricReport(messages, situation, progress.cefrLevel);
    setReport(rep);
    setStage(5);
    recordChatSession(situation.id, 130, {
      source: 'chatbot',
      title: situation.title,
      level: progress.cefrLevel,
      vocabulary: rep.vocabulary,
      grammar: rep.grammar,
      pronunciation: rep.pronunciation,
      interaction: rep.interaction,
    });
  };

  const exportFeedback = () => {
    if (!report) return;
    const payload = {
      platform: 'English Practice Website — SpeakMate AI',
      situation: situation.title,
      level: progress.cefrLevel,
      date: new Date().toISOString(),
      report,
      transcript: messages.map((m) => ({ role: m.role, text: m.text })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `speakmate-feedback-${situation.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveGeminiKey = () => {
    const k = tempKey.trim();
    setGeminiKey(k);
    try {
      if (k) window.sessionStorage.setItem('tlp-gemini-key', k);
      else window.sessionStorage.removeItem('tlp-gemini-key');
    } catch {
      // ignore
    }
    setShowKeyModal(false);
  };

  const radarData = report
    ? [
        { skill: 'Vocabulary', score: report.vocabulary, fullMark: 5 },
        { skill: 'Grammar', score: report.grammar, fullMark: 5 },
        { skill: 'Pronunciation', score: report.pronunciation, fullMark: 5 },
        { skill: 'Interaction', score: report.interaction, fullMark: 5 },
      ]
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Studio Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="pill-badge bg-emeraldMint-soft text-forest">
              <Bot className="h-3.5 w-3.5 text-emeraldMint-deep" />
              SpeakMate Studio
            </span>
            <span
              className={`pill-badge ${
                geminiKey ? 'bg-storyAmber-soft text-storyAmber-deep' : 'bg-forest/5 text-forest'
              }`}
            >
              {geminiKey ? 'Live Gemini Mode Active' : 'Smart Built-In Coach (Offline-Ready)'}
            </span>
          </div>
          <h1 className="font-editorial text-3xl font-bold text-forest sm:text-4xl">
            AI Speaking Chat Bot
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Practice realistic English dialogues with scaffolding, voice input, and Cambridge 0–5
            band feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-full border border-parchment-border bg-parchment-card p-1">
            {(['A1', 'A2', 'B1'] as CEFRLevel[]).map((l) => (
              <button
                key={l}
                onClick={() => setCefrLevel(l)}
                className={`rounded-full px-3 py-1 font-mono text-xs font-bold transition ${
                  progress.cefrLevel === l ? 'bg-forest text-emeraldMint' : 'text-ink-muted'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setTempKey(geminiKey);
              setShowKeyModal(true);
            }}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-2 text-xs font-bold text-forest hover:bg-parchment-warm"
          >
            <Settings2 className="h-3.5 w-3.5" />
            AI Engine
          </button>
        </div>
      </div>

      {/* 5-Stage Guided Workflow Stepper */}
      <div className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-parchment-border bg-parchment-card p-2.5 shadow-paper">
        {STAGE_META.map((s, idx) => {
          const active = stage === s.id;
          const reached =
            s.id === 1 ||
            (s.id <= 3 && stage >= 2) ||
            (s.id === 4 && messages.length > 0) ||
            (s.id === 5 && report !== null);
          return (
            <React.Fragment key={s.id}>
              <button
                onClick={() => reached && setStage(s.id)}
                disabled={!reached}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition min-w-[115px] ${
                  active
                    ? 'bg-forest text-emeraldMint shadow-sm'
                    : reached
                    ? 'bg-emeraldMint-soft/60 text-forest hover:bg-emeraldMint-soft'
                    : 'cursor-not-allowed text-ink-subtle/70'
                }`}
              >
                <span className="font-mono text-[10px]">0{s.id}</span>
                <span>{s.label}</span>
              </button>
              {idx < STAGE_META.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-parchment-border lg:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* STAGE 1: REAL SITUATIONS (All 7) */}
      <AnimatePresence mode="wait">
        {stage === 1 && (
          <motion.div
            key="stage-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h2 className="mb-1 font-editorial text-2xl font-bold text-forest">
              1. Pick a real-life situation
            </h2>
            <p className="mb-5 text-sm text-ink-muted">
              Every scenario matches authentic everyday communication for middle school learners.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {CHAT_SITUATIONS.map((sit) => {
                const done = progress.chatSessionsCompleted.includes(sit.id);
                return (
                  <button
                    key={sit.id}
                    onClick={() => chooseSituation(sit)}
                    className="paper-surface focus-ring group flex flex-col justify-between rounded-3xl p-5 text-left transition hover:-translate-y-1 hover:border-emeraldMint-deep/50"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-sm"
                          style={{ backgroundColor: `${sit.accentColor}22` }}
                        >
                          {sit.personaAvatar}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="font-mono text-[10px] font-bold text-ink-subtle">
                            {sit.levelRange}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emeraldMint-soft px-2 py-0.5 text-[10px] font-bold text-emeraldMint-deep">
                              <CheckCircle2 className="h-3 w-3" /> Done
                            </span>
                          )}
                        </div>
                      </div>
                      <h3 className="font-editorial text-lg font-bold leading-snug text-forest">
                        {sit.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-ink-subtle">
                        with {sit.personaName} · {sit.personaLocation}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs text-ink-muted">
                        {sit.contextDescription}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emeraldMint-deep transition group-hover:translate-x-1">
                      Start scenario <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STAGE 2: LANGUAGE SUPPORT */}
        {stage === 2 && (
          <motion.div
            key="stage-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="paper-surface rounded-[2rem] p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-parchment-border pb-5">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl"
                  style={{ backgroundColor: `${situation.accentColor}25` }}
                >
                  {situation.personaAvatar}
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emeraldMint-deep">
                    Step 2 · Language Support
                  </span>
                  <h2 className="font-editorial text-2xl font-bold text-forest sm:text-3xl">
                    {situation.title}
                  </h2>
                  <p className="text-xs text-ink-muted sm:text-sm">
                    <strong>Mission Goal:</strong> {situation.goal}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setStage(1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment px-3.5 py-1.5 text-xs font-bold text-forest"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Change Situation
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Sentence Starters */}
              <div className="rounded-2xl bg-parchment-warm p-5">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-forest">
                  Useful Sentence Starters
                </h3>
                <div className="space-y-2">
                  {situation.languageSupport.starters.map((st) => (
                    <button
                      key={st}
                      onClick={() => speakText(st, { rate: speechRate })}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-parchment-border bg-white px-3.5 py-2.5 text-left text-xs font-semibold text-forest hover:border-emeraldMint-deep"
                    >
                      <span>{st}</span>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-emeraldMint-deep" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Vocab */}
              <div className="rounded-2xl bg-parchment-warm p-5">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-forest">
                  Power Vocabulary
                </h3>
                <div className="space-y-2.5">
                  {situation.languageSupport.keyVocab.map((v) => (
                    <div
                      key={v.word}
                      className="rounded-xl border border-parchment-border bg-white px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <strong className="text-forest">{v.word}</strong>
                        <button
                          onClick={() => speakText(v.word, { rate: 0.9 })}
                          className="text-emeraldMint-deep"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-0.5 text-ink-subtle">{v.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Follow-Ups */}
              <div className="rounded-2xl bg-forest p-5 text-parchment">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-emeraldMint">
                  Keep It Going (Questions)
                </h3>
                <p className="mb-3 text-xs text-parchment/75">
                  Asking a follow-up question boosts your <strong>Maintaining Conversation</strong>{' '}
                  Cambridge band!
                </p>
                <div className="space-y-2">
                  {situation.languageSupport.followUps.map((f) => (
                    <button
                      key={f}
                      onClick={() => speakText(f, { rate: speechRate })}
                      className="flex w-full items-center justify-between gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 text-left text-xs font-semibold text-parchment hover:bg-white/20"
                    >
                      <span>{f}</span>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-emeraldMint" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                onClick={() => setStage(3)}
                className="tactile-btn focus-ring rounded-2xl bg-emeraldMint px-7 py-3.5 text-sm text-forest-deep shadow-btn-emerald"
              >
                Next: Choose Your Approach
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STAGE 3: CHOICE */}
        {stage === 3 && (
          <motion.div
            key="stage-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-bold text-forest sm:text-3xl">
                  3. How would you like to begin?
                </h2>
                <p className="text-sm text-ink-muted">
                  Pick a conversation angle — we'll load your opening line so you can edit or speak
                  it right away.
                </p>
              </div>
              <button
                onClick={() => setStage(2)}
                className="inline-flex items-center gap-1.5 rounded-full border border-parchment-border bg-parchment-card px-3.5 py-1.5 text-xs font-bold text-forest"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Language Support
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {situation.approaches.map((ap) => (
                <div
                  key={ap.id}
                  className="paper-surface flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 hover:border-emeraldMint-deep"
                >
                  <div>
                    <span className="pill-badge mb-3 bg-storyAmber-soft text-[10px] text-storyAmber-deep">
                      Approach Option
                    </span>
                    <h3 className="font-editorial text-xl font-bold text-forest">{ap.label}</h3>
                    <p className="mt-1.5 text-xs text-ink-muted">{ap.description}</p>
                    <div className="mt-4 rounded-xl bg-parchment-warm p-3 text-xs italic text-forest">
                      "{ap.starterLine}"
                    </div>
                  </div>
                  <button
                    onClick={() => startConversation(ap.id, ap.starterLine)}
                    className="tactile-btn mt-5 w-full rounded-2xl bg-forest px-4 py-3 text-sm text-emeraldMint shadow-btn-forest"
                  >
                    Start Talking
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* STAGE 4: LIVE CONVERSATION */}
        {stage === 4 && (
          <motion.div
            key="stage-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-6 lg:grid-cols-12"
          >
            {/* Chat Column */}
            <div className="paper-surface flex h-[600px] flex-col overflow-hidden rounded-[2rem] lg:col-span-8">
              {/* Persona Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-parchment-border bg-forest px-5 py-3.5 text-parchment">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-xl">
                    {situation.personaAvatar}
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-bold">{situation.personaName}</div>
                    <div className="text-[11px] text-parchment/70">
                      {situation.personaRole} · {situation.personaLocation}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="hidden items-center gap-1.5 text-[11px] text-parchment/80 sm:flex">
                    <span>Speed</span>
                    <input
                      type="range"
                      min={0.75}
                      max={1.15}
                      step={0.05}
                      value={speechRate}
                      onChange={(e) => setSpeechRate(Number(e.target.value))}
                      className="w-16 accent-emeraldMint"
                    />
                  </label>
                  <button
                    onClick={() => setAutoSpeak((v) => !v)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      autoSpeak ? 'bg-emeraldMint text-forest-deep' : 'bg-white/10 text-parchment'
                    }`}
                  >
                    {autoSpeak ? 'Auto-Voice On' : 'Voice Off'}
                  </button>
                  <span className="font-mono text-xs text-emeraldMint">{userTurnCount}/4 turns</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-parchment/60 p-5">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                        m.role === 'user'
                          ? 'rounded-br-sm bg-forest text-parchment'
                          : 'rounded-bl-sm border border-parchment-border bg-white text-ink'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span>{m.text}</span>
                        {m.role === 'bot' && (
                          <button
                            onClick={() => speakText(m.text, { rate: speechRate })}
                            title="Replay audio"
                            className="shrink-0 text-emeraldMint-deep hover:scale-110"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div
                        className={`mt-1 flex items-center gap-2 font-mono text-[10px] ${
                          m.role === 'user' ? 'text-parchment/60' : 'text-ink-subtle'
                        }`}
                      >
                        <span>{m.timestamp}</span>
                        {m.usedVoice && (
                          <span className="rounded bg-emeraldMint/20 px-1.5 py-0.5 text-emeraldMint">
                            🎤 Voice {Math.round((m.confidence ?? 0.85) * 100)}%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Inline gentle coaching chip */}
                    {m.role === 'user' && m.turnFeedback && (
                      <div className="mt-1.5 max-w-[85%] rounded-xl border border-emeraldMint-deep/20 bg-emeraldMint-soft/75 px-3 py-1.5 text-[11px] text-forest">
                        {m.turnFeedback.praise && (
                          <strong className="mr-1.5 text-emeraldMint-deep">
                            ✓ {m.turnFeedback.praise}
                          </strong>
                        )}
                        <span>{m.turnFeedback.tip}</span>
                      </div>
                    )}
                  </div>
                ))}

                {thinking && (
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-parchment-border bg-white px-4 py-2.5 text-xs font-semibold text-ink-subtle">
                    <Sparkles className="h-3.5 w-3.5 animate-spin text-emeraldMint-deep" />
                    {situation.personaName} is thinking...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Composer */}
              <div className="border-t border-parchment-border bg-white p-4">
                {voiceStatus && (
                  <div className="mb-2 text-xs font-semibold text-emeraldMint-deep">
                    {voiceStatus}
                  </div>
                )}
                <div className="flex items-end gap-2">
                  <button
                    onClick={handleMic}
                    title="Speak your reply"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition ${
                      listening
                        ? 'animate-pulse bg-editorialRed text-white'
                        : 'bg-emeraldMint text-forest-deep shadow-btn-emerald'
                    }`}
                  >
                    {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </button>
                  <textarea
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Speak with the mic or type your reply in English..."
                    className="flex-1 resize-none rounded-2xl border border-parchment-border bg-parchment px-4 py-2.5 text-sm text-ink outline-none focus:border-forest"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!draft.trim() || thinking}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-emeraldMint shadow-btn-forest disabled:opacity-40"
                    title="Send reply"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-ink-subtle">
                    Tip: Try 2–4 turns with at least one question for your best band score.
                  </span>
                  <button
                    onClick={finishAndEvaluate}
                    disabled={userTurnCount < 1}
                    className="tactile-btn rounded-xl bg-storyAmber px-4 py-2 text-xs text-forest-deep shadow-btn-amber disabled:opacity-45"
                  >
                    <Award className="h-3.5 w-3.5" />
                    Finish & Get 4-Skill Feedback
                  </button>
                </div>
              </div>
            </div>

            {/* Right Cheat-Sheet Sidebar */}
            <div className="space-y-4 lg:col-span-4">
              <div className="paper-surface rounded-3xl p-5">
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-forest">
                  Quick Phrase Bank (Tap to Insert)
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...situation.languageSupport.starters, ...situation.languageSupport.followUps].map(
                    (phrase) => (
                      <button
                        key={phrase}
                        onClick={() => setDraft((d) => (d ? `${d} ${phrase}` : phrase))}
                        className="rounded-xl border border-parchment-border bg-parchment-warm px-3 py-1.5 text-left text-xs font-semibold text-forest transition hover:border-emeraldMint-deep hover:bg-emeraldMint-soft/50"
                      >
                        + {phrase}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="paper-surface rounded-3xl p-5">
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-forest">
                  Pronunciation Focus
                </div>
                <div className="space-y-2.5">
                  {situation.pronunciationFocus.map((p) => (
                    <div
                      key={p.phrase}
                      className="rounded-xl border border-parchment-border bg-parchment p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-forest">{p.phrase}</strong>
                        <button
                          onClick={() => speakText(p.phrase, { rate: 0.82 })}
                          className="text-emeraldMint-deep"
                          title="Listen slowly"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-skyTeal-deep">
                        {p.ipaHint}
                      </div>
                      <div className="mt-1 text-[11px] text-ink-subtle">{p.stressTip}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE 5: 4-DIMENSION CAMBRIDGE RUBRIC REPORT */}
        {stage === 5 && report && (
          <motion.div
            key="stage-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Hero Score Card */}
            <div className="dot-grid-teal rounded-[2rem] p-6 text-parchment shadow-tactile-dark sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="pill-badge mb-2 bg-emeraldMint/20 text-emeraldMint">
                    Step 5 · Cambridge-Aligned Speaking Feedback
                  </span>
                  <h2 className="font-editorial text-3xl font-bold sm:text-4xl">
                    Overall Band:{' '}
                    <span className="text-emeraldMint">{report.overallBand.toFixed(1)}</span> / 5.0
                  </h2>
                  <p className="mt-1 text-sm text-parchment/80">
                    Scenario: <strong>{situation.title}</strong> · Estimated Level:{' '}
                    <strong className="text-storyAmber">{report.cefrEstimate}</strong>
                  </p>

                  {/* 4 Exact Required Dimension Meters */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      { label: 'Vocabulary', score: report.vocabulary, color: '#B5DBC8' },
                      { label: 'Grammar', score: report.grammar, color: '#CFA263' },
                      { label: 'Pronunciation', score: report.pronunciation, color: '#8BB2B9' },
                      { label: 'Maintaining Conversation', score: report.interaction, color: '#D68989' },
                    ].map((dim) => (
                      <div
                        key={dim.label}
                        className="rounded-2xl border border-white/10 bg-white/5 p-3.5"
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{dim.label}</span>
                          <span className="font-mono text-sm" style={{ color: dim.color }}>
                            {dim.score.toFixed(1)}/5
                          </span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${(dim.score / 5) * 100}%`,
                              backgroundColor: dim.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recharts Radar */}
                <div className="h-64 rounded-3xl border border-white/10 bg-white/5 p-2 lg:col-span-5">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.2)" />
                      <PolarAngleAxis
                        dataKey="skill"
                        tick={{ fill: '#FBF7EE', fontSize: 12, fontWeight: 600 }}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 5]}
                        tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 10 }}
                      />
                      <Radar
                        name="Speaking Band"
                        dataKey="score"
                        stroke="#B5DBC8"
                        fill="#B5DBC8"
                        fillOpacity={0.34}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Detail Cards */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="paper-surface rounded-3xl p-6">
                <h3 className="mb-3 font-editorial text-xl font-bold text-forest">
                  Strengths & Next Steps
                </h3>
                <div className="space-y-2.5">
                  {report.strengths.map((s) => (
                    <div
                      key={s}
                      className="flex items-start gap-2 rounded-xl bg-emeraldMint-soft/70 p-3 text-xs text-forest"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emeraldMint-deep" />
                      <span>{s}</span>
                    </div>
                  ))}
                  {report.improvements.map((imp) => (
                    <div
                      key={imp}
                      className="flex items-start gap-2 rounded-xl bg-storyAmber-soft/80 p-3 text-xs text-ink"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-storyAmber-deep" />
                      <span>{imp}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-parchment-border pt-4 text-center">
                  <div>
                    <div className="font-mono text-lg font-bold text-forest">
                      {report.stats.totalWords}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-ink-subtle">Words</div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-forest">
                      {report.stats.questionsAsked}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-ink-subtle">Questions</div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-forest">
                      {report.stats.voiceTurns}
                    </div>
                    <div className="text-[10px] font-bold uppercase text-ink-subtle">Voice Turns</div>
                  </div>
                </div>
              </div>

              <div className="paper-surface rounded-3xl p-6">
                <h3 className="mb-3 font-editorial text-xl font-bold text-forest">
                  Upgraded Sentence Suggestions
                </h3>
                <div className="space-y-3">
                  {report.rewrites.map((rw, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-parchment-border bg-parchment p-3.5 text-xs"
                    >
                      <div className="text-ink-subtle">
                        <strong>You said:</strong> "{rw.original}"
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 text-emeraldMint-deep">
                        <span>
                          <strong>Stronger:</strong> "{rw.improved}"
                        </span>
                        <button
                          onClick={() => speakText(rw.improved, { rate: 0.9 })}
                          title="Hear upgraded version"
                        >
                          <Volume2 className="h-4 w-4 shrink-0" />
                        </button>
                      </div>
                      <div className="mt-1 text-[11px] text-ink-muted">{rw.reason}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => {
                    setStage(1);
                    setMessages([]);
                    setReport(null);
                  }}
                  className="tactile-btn rounded-2xl bg-forest px-5 py-3 text-sm text-emeraldMint shadow-btn-forest"
                >
                  <RotateCcw className="h-4 w-4" />
                  Try Another Situation
                </button>
                <button
                  onClick={exportFeedback}
                  className="focus-ring inline-flex items-center gap-2 rounded-2xl border border-parchment-border bg-white px-5 py-3 text-sm font-bold text-forest hover:bg-parchment-warm"
                >
                  <Download className="h-4 w-4" />
                  Download Report (JSON)
                </button>
              </div>
              <button
                onClick={() => onNavigate('teacher')}
                className="text-xs font-bold text-emeraldMint-deep hover:underline"
              >
                View full analytics in Teacher Hub →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optional Gemini Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm">
          <div className="paper-surface w-full max-w-md rounded-3xl p-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-editorial text-xl font-bold text-forest">
                <KeyRound className="h-5 w-5 text-storyAmber-deep" />
                AI Engine Mode
              </h3>
              <button
                onClick={() => setShowKeyModal(false)}
                className="rounded-lg p-1 text-ink-subtle hover:bg-parchment-warm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-ink-muted">
              By default, <strong>SpeakMate Studio</strong> runs our built-in Smart Speaking Coach
              (100% offline-ready, zero keys needed — great for university jury demos). Optionally,
              paste your own Gemini API key below to enable live open-ended replies. Keys are kept
              only in browser <code className="rounded bg-parchment-warm px-1">sessionStorage</code>{' '}
              and never saved to code.
            </p>
            <input
              type="password"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="Optional: AIza... (leave empty for Built-In Coach)"
              className="mt-4 w-full rounded-xl border border-parchment-border bg-parchment px-3.5 py-2.5 font-mono text-xs outline-none focus:border-forest"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setTempKey('')}
                className="rounded-xl px-4 py-2 text-xs font-bold text-ink-muted hover:bg-parchment-warm"
              >
                Clear
              </button>
              <button
                onClick={saveGeminiKey}
                className="rounded-xl bg-forest px-5 py-2 text-xs font-bold text-emeraldMint"
              >
                Save Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
