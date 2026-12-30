import { AppRoute, CEFRLevel, ReadinessResult } from '../types';
import { MissionCatalogItem } from '../data/readinessData';

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function evaluateReadiness(params: {
  mission: MissionCatalogItem;
  moodLevel: number;
  answer1: string;
  answer2: string;
  usedVoice: boolean;
  voiceConfidence?: number;
  cefrLevel: CEFRLevel;
}): ReadinessResult {
  const { mission, moodLevel, answer1, answer2, usedVoice, voiceConfidence = 0.85 } = params;
  const combined = `${answer1} ${answer2}`.toLowerCase();
  const a1Words = answer1.trim().split(/\s+/).filter(Boolean);
  const a2Words = answer2.trim().split(/\s+/).filter(Boolean);
  const targetEchoWords = mission.readinessPrompt.echoPhrase
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  // 1. Vocabulary Spark (0-100)
  const kwHits = mission.readinessPrompt.keywords1.filter((k) => combined.includes(k)).length;
  const vocabSpark = clamp(
    (a1Words.length >= 2 ? 42 : a1Words.length * 18) +
      Math.min(40, kwHits * 20) +
      (a1Words.length >= 7 ? 18 : a1Words.length >= 4 ? 10 : 0)
  );

  // 2. Sentence Flow / Echo Accuracy (0-100)
  const echoHits = targetEchoWords.filter((w) => answer2.toLowerCase().includes(w)).length;
  const echoRatio = targetEchoWords.length > 0 ? echoHits / targetEchoWords.length : 0;
  const sentenceFlow = clamp(
    (a2Words.length >= 3 ? 35 : a2Words.length * 10) +
      echoRatio * 55 +
      (answer1.includes('because') || answer1.includes('to ') ? 10 : 0)
  );

  // 3. Voice Courage (0-100)
  const voiceCourage = usedVoice
    ? clamp(68 + voiceConfidence * 32)
    : clamp(48 + Math.min(28, (a1Words.length + a2Words.length) * 2.2));

  // 4. Mood Calibration (0-100) — never punishes nervous kids harshly!
  const moodFit = clamp(48 + moodLevel * 10);

  const score = clamp(
    vocabSpark * 0.34 + sentenceFlow * 0.32 + voiceCourage * 0.18 + moodFit * 0.16
  );

  let verdict: ReadinessResult['verdict'] = 'warming';
  let coachMessage =
    "Almost there! Let's give your brain one tiny 5-second English boost — try adding a few more words or tapping the audio hint.";
  let bonusTip = mission.readinessPrompt.starterHint1;

  if (score >= 80) {
    verdict = 'primed';
    coachMessage = `AI Verdict: You're ready (${score}% match) for ${mission.title}! Great vocabulary, smooth rhythm, and strong speaking energy.`;
    bonusTip = usedVoice
      ? 'Voice Courage bonus unlocked: +20 Warm-Up XP!'
      : 'Awesome written readiness! Try tapping the mic inside the game for extra pronunciation feedback.';
  } else if (score >= 56) {
    verdict = 'ready';
    coachMessage = `Nice warm-up — I think you're ready to start ${mission.title}! I'll keep gentle phrase hints handy inside.`;
    bonusTip = moodLevel <= 2
      ? 'Going at your own relaxed pace — zero pressure, just have fun speaking!'
      : 'Try speaking one full sentence aloud in your first round for a streak boost.';
  }

  return {
    id: `rd-${Date.now()}`,
    targetRoute: mission.route as AppRoute,
    targetTitle: mission.title,
    timestamp: new Date().toISOString(),
    moodLevel,
    score,
    verdict,
    usedVoice,
    breakdown: {
      vocabSpark,
      sentenceFlow,
      voiceCourage,
      moodFit,
    },
    coachMessage,
    bonusTip,
    sampleAnswer: mission.readinessPrompt.example1,
  };
}
