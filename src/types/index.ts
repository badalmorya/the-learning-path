export type CEFRLevel = 'A1' | 'A2' | 'B1';

export type AppRoute =
  | 'home'
  | 'login'
  | 'dashboard'
  | 'exercises'
  | 'matching'
  | 'quiz'
  | 'story'
  | 'games'
  | 'escape'
  | 'jumanji'
  | 'roleplay'
  | 'chatbot'
  | 'teacher';

export interface PlayerAvatar {
  id: string;
  name: string;
  emoji: string;
  bg: string;
  ring: string;
  tagline: string;
}

export interface SavedPlayerProfile {
  id: string;
  displayName: string;
  avatarId: string;
  grade: number;
  classCode?: string;
  cefrLevel: CEFRLevel;
  xp: number;
  streakDays: number;
  role: 'student' | 'teacher';
  dailyGoalMinutes: number;
  moodLevel: number; // 1-5
}

export interface ReadinessResult {
  id: string;
  targetRoute: AppRoute;
  targetTitle: string;
  timestamp: string;
  moodLevel: number;
  score: number; // 0-100
  verdict: 'warming' | 'ready' | 'primed';
  usedVoice: boolean;
  breakdown: {
    vocabSpark: number;
    sentenceFlow: number;
    voiceCourage: number;
    moodFit: number;
  };
  coachMessage: string;
  bonusTip: string;
  sampleAnswer: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: 'emerald' | 'amber' | 'red' | 'teal';
  xpBonus: number;
}

export interface SpeakingScoreRecord {
  id: string;
  timestamp: string;
  source: 'chatbot' | 'matching' | 'quiz' | 'story' | 'escape' | 'jumanji' | 'roleplay';
  title: string;
  level: CEFRLevel;
  vocabulary: number; // 0-5 Cambridge band
  grammar: number; // 0-5 Cambridge band
  pronunciation: number; // 0-5 Cambridge band
  interaction: number; // 0-5 Cambridge band (maintaining conversation)
  notes?: string;
}

export interface UserProgress {
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  cefrLevel: CEFRLevel;
  soundEnabled: boolean;
  displayName: string;
  completedExercises: string[];
  storyEndingsUnlocked: string[];
  gamesPlayed: string[];
  chatSessionsCompleted: string[];
  badgesUnlocked: string[];
  speakingHistory: SpeakingScoreRecord[];
  dailyGoalMinutes: number;
  minutesPracticedToday: number;
  isLoggedIn?: boolean;
  role?: 'student' | 'teacher';
  avatarId?: string;
  grade?: number;
  classCode?: string;
  moodLevel?: number;
  readinessHistory?: ReadinessResult[];
  savedProfiles?: SavedPlayerProfile[];
}

export interface GeniallyResource {
  id: string;
  category: 'exercise' | 'game';
  kind: 'matching' | 'quiz' | 'story' | 'escape' | 'jumanji' | 'roleplay';
  title: string;
  subtitle: string;
  url: string;
  nativeRoute: AppRoute;
  cefrRange: string;
  duration: string;
  pedagogyNote: string;
}

export interface MatchingItem {
  id: string;
  label: string;
  categoryId: string;
  emoji: string;
  color: string;
  tip: string;
  speakingStarter: string;
}

export interface MatchingCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
}

export interface MatchingPack {
  id: string;
  title: string;
  subtitle: string;
  instruction: string;
  level: CEFRLevel;
  xpReward: number;
  categories: MatchingCategory[];
  items: MatchingItem[];
  speakingPrompt: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  visualTone: 'teal' | 'amber' | 'coral' | 'forest';
  emoji: string;
  sayCue: string;
}

export interface QuizQuestion {
  id: string;
  lead: string;
  highlight: string;
  tail: string;
  level: CEFRLevel;
  skillFocus: string;
  explanation: string;
  options: QuizOption[];
}

export interface QuizDeck {
  id: string;
  title: string;
  edition: string;
  level: CEFRLevel;
  secondsPerQuestion: number;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface StoryChoice {
  id: string;
  label: string;
  spokenKeywords: string[];
  nextNodeId: string;
  languageTag: string;
}

export interface StoryVocab {
  word: string;
  meaning: string;
  example: string;
}

export interface StoryNode {
  id: string;
  title: string;
  location: string;
  image: string;
  gradient: string;
  narrative: string;
  prompt: string;
  speakingTask: string;
  isEnding?: boolean;
  endingId?: string;
  endingBadge?: string;
  vocab: StoryVocab[];
  choices: StoryChoice[];
}

export interface ChatTurnFeedback {
  tip: string;
  upgrade?: string;
  praise?: string;
  matchedPhrases: string[];
}

export interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  timestamp: string;
  usedVoice?: boolean;
  confidence?: number;
  turnFeedback?: ChatTurnFeedback;
}

export interface ChatSituation {
  id: string;
  title: string;
  shortTitle: string;
  personaName: string;
  personaRole: string;
  personaLocation: string;
  personaAvatar: string;
  accentColor: string;
  levelRange: string;
  goal: string;
  contextDescription: string;
  openingLines: Record<CEFRLevel, string>;
  approaches: {
    id: string;
    label: string;
    description: string;
    starterLine: string;
  }[];
  languageSupport: {
    starters: string[];
    keyVocab: { word: string; note: string }[];
    followUps: string[];
  };
  sampleReplyPool: {
    triggers: string[];
    responses: string[];
  }[];
  closingReplies: string[];
  pronunciationFocus: {
    phrase: string;
    ipaHint: string;
    stressTip: string;
  }[];
}

export interface RubricReport {
  vocabulary: number;
  grammar: number;
  pronunciation: number;
  interaction: number;
  overallBand: number;
  cefrEstimate: string;
  strengths: string[];
  improvements: string[];
  rewrites: { original: string; improved: string; reason: string }[];
  pronunciationDrills: { phrase: string; ipaHint: string; stressTip: string }[];
  stats: {
    userTurns: number;
    totalWords: number;
    uniqueWords: number;
    questionsAsked: number;
    supportPhrasesUsed: number;
    voiceTurns: number;
  };
}
