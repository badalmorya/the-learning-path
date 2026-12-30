import { ChatMessage, ChatSituation, ChatTurnFeedback, RubricReport, CEFRLevel } from '../types';

const CONNECTORS = [
  'because', 'however', 'also', 'then', 'after', 'before', 'so', 'although',
  'for example', 'actually', 'definitely', 'maybe', 'instead', 'meanwhile',
  'what about', 'how about', 'by the way', 'as a result',
];

const B1_MARKERS = [
  'recommend', 'available', 'confident', 'collaborate', 'authentic', 'experience',
  'reschedule', 'opportunity', 'compromise', 'definitely', 'genuinely', 'wonder',
  'prefer', 'would rather', 'looking forward', 'could you', 'appreciate',
];

function clampBand(val: number): number {
  return Math.max(1.5, Math.min(5.0, Math.round(val * 2) / 2));
}

export function analyzeSingleTurn(
  userText: string,
  situation: ChatSituation
): ChatTurnFeedback {
  const lower = userText.toLowerCase();
  const words = lower.split(/\s+/).filter(Boolean);
  const matchedPhrases: string[] = [];

  for (const vocab of situation.languageSupport.keyVocab) {
    if (lower.includes(vocab.word.toLowerCase().split(' ')[0])) {
      matchedPhrases.push(vocab.word);
    }
  }
  for (const starter of situation.languageSupport.starters) {
    const chunk = starter.toLowerCase().replace(/\.\.\./g, '').trim().split(' ').slice(0, 2).join(' ');
    if (chunk.length >= 4 && lower.includes(chunk)) {
      matchedPhrases.push(chunk);
    }
  }

  let praise: string | undefined;
  let tip = 'Nice turn! Try adding "because..." or a follow-up question to keep the chat flowing.';
  let upgrade: string | undefined;

  if (words.length >= 12 && userText.includes('?')) {
    praise = 'Awesome interaction — long natural answer + a follow-up question!';
    tip = 'Great turn-taking rhythm, right in line with Cambridge A2/B1 Interactive Communication.';
  } else if (words.length >= 9) {
    praise = 'Strong sentence length!';
    tip = 'Bonus tip: bounce the conversation back with a short question (e.g., "What about you?").';
  } else if (words.length <= 4) {
    tip = 'Short replies are totally okay at first — next time try extending with a reason or detail!';
    upgrade = `Try expanding: "${userText.replace(/[.!?]+$/, '')} because it sounds really fun!"`;
  }

  if (/\bi want\b/i.test(userText) && situation.id !== 'foreign-teen') {
    upgrade = userText.replace(/\bi want\b/gi, "I'd like");
    tip = 'Softening "I want" → "I\'d like" sounds much more polite in real-life English.';
  } else if (/\bgive me\b/i.test(userText)) {
    upgrade = userText.replace(/\bgive me\b/gi, 'Could I please have');
    tip = 'Use "Could I please have..." instead of "Give me" for polite requests.';
  } else if (/\bi go yesterday\b/i.test(userText)) {
    upgrade = userText.replace(/\bi go yesterday\b/gi, 'I went yesterday');
    tip = 'Watch irregular past verbs: go → went!';
  } else if (/\bhe don't\b|\bshe don't\b|\bit don't\b/i.test(userText)) {
    upgrade = userText.replace(/\b(he|she|it) don't\b/gi, "$1 doesn't");
    tip = 'Subject-verb check: he/she/it uses "doesn\'t".';
  } else if (/\bvery good\b/i.test(userText) && !upgrade) {
    upgrade = userText.replace(/\bvery good\b/gi, 'really impressive');
    tip = 'Vocabulary boost: swap "very good" for "awesome", "fantastic", or "really impressive".';
  } else if (/\bi am agree\b/i.test(userText)) {
    upgrade = userText.replace(/\bi am agree\b/gi, 'I agree');
    tip = 'Common EFL fix: say "I agree" (without "am").';
  }

  if (matchedPhrases.length > 0 && !praise) {
    praise = `Great use of Language Support (${matchedPhrases[0]})!`;
  }

  return { tip, upgrade, praise, matchedPhrases: Array.from(new Set(matchedPhrases)) };
}

export function generateBotReply(
  userText: string,
  situation: ChatSituation,
  userTurnCount: number
): string {
  if (userTurnCount >= 4) {
    return situation.closingReplies[userTurnCount % situation.closingReplies.length];
  }

  const lower = userText.toLowerCase();
  for (const pool of situation.sampleReplyPool) {
    if (pool.triggers.some((t) => lower.includes(t))) {
      return pool.responses[userTurnCount % pool.responses.length];
    }
  }

  // Fallback contextual prompt keeping dialogue lively
  const followUp = situation.languageSupport.followUps[userTurnCount % situation.languageSupport.followUps.length];
  return `That's really interesting — I like how clearly you explained that! Let me ask you one more thing: ${followUp}`;
}

export function buildRubricReport(
  messages: ChatMessage[],
  situation: ChatSituation,
  targetLevel: CEFRLevel
): RubricReport {
  const userMsgs = messages.filter((m) => m.role === 'user');
  const allText = userMsgs.map((m) => m.text).join(' ');
  const tokens = allText
    .toLowerCase()
    .replace(/[^a-z0-9'\s?]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && w !== '?');
  const uniqueSet = new Set(tokens);
  const questionsAsked = userMsgs.filter((m) => m.text.includes('?') || /^(what|why|how|where|when|do|does|did|can|could|would|should|is|are)\b/i.test(m.text.trim())).length;
  const connectorsUsed = CONNECTORS.filter((c) => allText.toLowerCase().includes(c)).length;
  const b1Used = B1_MARKERS.filter((w) => allText.toLowerCase().includes(w)).length;
  const supportPhrasesUsed = userMsgs.reduce(
    (sum, m) => sum + (m.turnFeedback?.matchedPhrases.length ?? 0),
    0
  );
  const voiceTurns = userMsgs.filter((m) => m.usedVoice).length;
  const avgConfidence =
    voiceTurns > 0
      ? userMsgs.filter((m) => m.usedVoice).reduce((a, b) => a + (b.confidence ?? 0.85), 0) / voiceTurns
      : 0.82;

  const avgWords = userMsgs.length > 0 ? tokens.length / userMsgs.length : 0;
  const lexicalRatio = tokens.length > 0 ? uniqueSet.size / tokens.length : 0;

  // Grammar error count (lightweight heuristics)
  const grammarIssues: { original: string; improved: string; reason: string }[] = [];
  for (const m of userMsgs) {
    if (m.turnFeedback?.upgrade) {
      grammarIssues.push({
        original: m.text,
        improved: m.turnFeedback.upgrade,
        reason: m.turnFeedback.tip,
      });
    }
  }
  if (grammarIssues.length === 0 && userMsgs.length > 0) {
    const sample = userMsgs[userMsgs.length - 1].text;
    grammarIssues.push({
      original: sample,
      improved: `${sample.replace(/[.!?]+$/, '')} — what do you think about that?`,
      reason: 'Sample B1 stretch: tack on a short conversational tag to invite your partner in.',
    });
  }

  // Cambridge 0-5 band heuristics
  const vocabulary = clampBand(2.2 + Math.min(1.6, uniqueSet.size / 22) + Math.min(0.6, supportPhrasesUsed * 0.25) + Math.min(0.5, b1Used * 0.2) + (lexicalRatio > 0.68 ? 0.2 : 0));
  const grammar = clampBand(3.0 + (avgWords >= 9 ? 0.7 : avgWords >= 6 ? 0.3 : -0.4) + Math.min(0.6, connectorsUsed * 0.25) - Math.min(0.9, Math.max(0, grammarIssues.length - 1) * 0.3));
  const pronunciation = clampBand(
    voiceTurns > 0
      ? 2.8 + avgConfidence * 1.9
      : 3.1 + Math.min(0.6, tokens.length / 60) // text-mode fair baseline with note to try voice
  );
  const interaction = clampBand(
    2.1 +
      Math.min(1.1, userMsgs.length * 0.28) +
      Math.min(0.9, questionsAsked * 0.38) +
      Math.min(0.7, connectorsUsed * 0.22)
  );

  const overallBand = Math.round(((vocabulary + grammar + pronunciation + interaction) / 4) * 10) / 10;

  let cefrEstimate = 'A1+ Building';
  if (overallBand >= 4.2) cefrEstimate = 'B1 Strong';
  else if (overallBand >= 3.5) cefrEstimate = 'A2+ → B1';
  else if (overallBand >= 2.8) cefrEstimate = 'A2 Solid';

  const strengths: string[] = [];
  if (questionsAsked >= 1) strengths.push(`Asked ${questionsAsked} follow-up question${questionsAsked > 1 ? 's' : ''}, keeping the dialogue genuinely two-way.`);
  if (supportPhrasesUsed > 0) strengths.push(`Successfully activated ${supportPhrasesUsed} phrase(s) from the Language Support toolkit.`);
  if (avgWords >= 8) strengths.push(`Strong average turn length (${avgWords.toFixed(1)} words/turn), exceeding typical A1 one-word replies.`);
  if (voiceTurns > 0) strengths.push(`Practiced aloud using the microphone on ${voiceTurns} turn(s) — great courage!`);
  if (strengths.length === 0) strengths.push('Completed the real-life situation from opening to wrap-up — a strong confidence win!');

  const improvements: string[] = [];
  if (questionsAsked === 0) improvements.push('Try ending at least one turn with a question (e.g., "What about you?" or "Is breakfast included?").');
  if (connectorsUsed === 0) improvements.push('Add linking words like "because", "however", or "after that" to lift Discourse Management to B1.');
  if (voiceTurns === 0) improvements.push('Try speaking 1–2 replies via the microphone button next time to unlock live pronunciation confidence tracking.');
  if (targetLevel === 'B1' && b1Used === 0) improvements.push('Aim for 2–3 higher-level phrases (e.g., "recommend", "I\'d rather", "I\'m looking forward to").');
  if (improvements.length === 0) improvements.push('Keep challenging yourself with the B1 Summer Course or Instagram Post scenario next!');

  return {
    vocabulary,
    grammar,
    pronunciation,
    interaction,
    overallBand,
    cefrEstimate,
    strengths,
    improvements,
    rewrites: grammarIssues.slice(0, 3),
    pronunciationDrills: situation.pronunciationFocus,
    stats: {
      userTurns: userMsgs.length,
      totalWords: tokens.length,
      uniqueWords: uniqueSet.size,
      questionsAsked,
      supportPhrasesUsed,
      voiceTurns,
    },
  };
}

// Optional live Gemini API call (key supplied safely by user in sessionStorage only — never hardcoded)
export async function callOptionalGemini(
  apiKey: string,
  situation: ChatSituation,
  history: ChatMessage[],
  latestUserText: string,
  level: CEFRLevel
): Promise<string | null> {
  try {
    const systemInstruction = `You are ${situation.personaName}, a ${situation.personaRole} in ${situation.personaLocation}. You are role-playing with a middle-school EFL student (CEFR ${level}). Scenario: ${situation.contextDescription}. Keep replies warm, natural, age-appropriate, 2-3 sentences max, and always end with one easy engaging follow-up question unless closing.`;
    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      })),
      { role: 'user', parts: [{ text: latestUserText }] },
    ];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.75, maxOutputTokens: 160 },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return typeof reply === 'string' && reply.trim() ? reply.trim() : null;
  } catch {
    return null;
  }
}
