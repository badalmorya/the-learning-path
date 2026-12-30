import { AppRoute, PlayerAvatar } from '../types';

export const PLAYER_AVATARS: PlayerAvatar[] = [
  { id: 'beret', name: 'Sara', emoji: 'S', bg: '#E8F0EC', ring: '#1B3B31', tagline: 'Story' },
  { id: 'scout', name: 'Milo', emoji: 'M', bg: '#F4EFE7', ring: '#85551C', tagline: 'Explorer' },
  { id: 'musician', name: 'Lina', emoji: 'L', bg: '#EBF0F1', ring: '#3E6B73', tagline: 'Audio' },
  { id: 'detective', name: 'Leo', emoji: 'E', bg: '#EEEEEA', ring: '#3F4441', tagline: 'Logic' },
  { id: 'actor', name: 'Zoe', emoji: 'Z', bg: '#F5ECEC', ring: '#7E1E1F', tagline: 'Drama' },
  { id: 'astronaut', name: 'Max', emoji: 'X', bg: '#ECEEF3', ring: '#3F4D6B', tagline: 'Science' },
];

export const MOOD_OPTIONS = [
  { level: 1, emoji: '1', label: 'Hesitant', hint: 'Gentle pace with extra cues' },
  { level: 2, emoji: '2', label: 'Warming up', hint: 'Sentence starters shown first' },
  { level: 3, emoji: '3', label: 'Steady', hint: 'Balanced speaking practice' },
  { level: 4, emoji: '4', label: 'Confident', hint: 'Ready for open conversation' },
  { level: 5, emoji: '5', label: 'Eager', hint: 'Stretch phrasing unlocked' },
];

export interface MissionCatalogItem {
  route: AppRoute;
  title: string;
  shortTag: string;
  category: 'exercise' | 'game' | 'ai';
  description: string;
  image: string;
  cefr: string;
  duration: string;
  xpReward: number;
  accent: string;
  players: string;
  geniallyConnected: boolean;
  readinessPrompt: {
    question1: string;
    keywords1: string[];
    starterHint1: string;
    example1: string;
    echoPhrase: string;
    echoTip: string;
  };
}

export const MISSION_CATALOG: MissionCatalogItem[] = [
  {
    route: 'escape',
    title: 'Locked Library Escape Room',
    shortTag: 'Quest',
    category: 'game',
    description: 'Solve four language riddles, idioms, and clues to unlock the library exit.',
    image: './assets/game-escape.jpg',
    cefr: 'A2–B1',
    duration: '12 min',
    xpReward: 140,
    accent: '#1B3B31',
    players: 'Solo or team',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'Name one object you might find inside an old library and explain how it helps you.',
      keywords1: ['map', 'key', 'book', 'lantern', 'light', 'clue', 'lock', 'door', 'desk', 'note', 'diary'],
      starterHint1: 'Example frame: "I might find a map because it shows the secret door."',
      example1: 'I might find a glowing lantern or a map to read clues in the dark.',
      echoPhrase: 'Break a leg, let us unlock the first room!',
      echoTip: 'Keep an upbeat pace — "break a leg" is a friendly idiom meaning good luck.',
    },
  },
  {
    route: 'jumanji',
    title: 'Jumanji Speaking Safari',
    shortTag: 'Board game',
    category: 'game',
    description: 'Turn-based dice board with Taboo prompts, tongue twisters, and brief monologues.',
    image: './assets/game-jumanji.jpg',
    cefr: 'A1–B1',
    duration: '15 min',
    xpReward: 120,
    accent: '#85551C',
    players: '1–4 players',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'What is one item you would pack for an adventure expedition, and why?',
      keywords1: ['water', 'map', 'compass', 'boots', 'hat', 'backpack', 'food', 'friend', 'flashlight', 'camera'],
      starterHint1: 'Example frame: "I would pack water and a compass so I stay safe."',
      example1: 'I would bring a compass and snacks to stay safe with my team.',
      echoPhrase: 'Ready to roll the dice and speak aloud!',
      echoTip: 'Aim for clear ending consonants in "dice" and "aloud".',
    },
  },
  {
    route: 'roleplay',
    title: 'Role-Playing Arena',
    shortTag: 'Role-play',
    category: 'game',
    description: 'Two-role scenario cards with hidden twists, useful phrases, and a 90-second timer.',
    image: './assets/game-roleplay.jpg',
    cefr: 'A2–B1',
    duration: '10 min',
    xpReward: 95,
    accent: '#7E1E1F',
    players: 'Pair or solo',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'How do you politely start a conversation with someone at a café or museum?',
      keywords1: ['excuse', 'hello', 'hi', 'please', 'could', 'help', 'good', 'sorry', 'may'],
      starterHint1: 'Example frame: "Excuse me, could you help me for a moment, please?"',
      example1: 'Excuse me, could I please ask a quick question about my order?',
      echoPhrase: 'Excuse me, could you help me find the right room?',
      echoTip: 'Link "could you" smoothly and end with a polite rising tone.',
    },
  },
  {
    route: 'story',
    title: 'The Key of Maplewood',
    shortTag: 'Branching story',
    category: 'exercise',
    description: 'Interactive school narrative with four endings, glossary support, and spoken choices.',
    image: './assets/story-door.jpg',
    cefr: 'A2–B1',
    duration: '8 min',
    xpReward: 110,
    accent: '#85551C',
    players: 'Solo',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'If you found a golden key at school, what room do you think it would open?',
      keywords1: ['door', 'room', 'secret', 'box', 'music', 'roof', 'garden', 'vault', 'treasure', 'library'],
      starterHint1: 'Example frame: "I think the key opens a secret music room upstairs."',
      example1: 'I think it opens a hidden vault full of old student diaries.',
      echoPhrase: 'Let us try the key on the basement door!',
      echoTip: 'Stress "key", "base-ment", and "door" for natural rhythm.',
    },
  },
  {
    route: 'matching',
    title: 'Activate Your Well-Being',
    shortTag: 'Matching',
    category: 'exercise',
    description: 'Categorize twelve everyday habits across four pillars, then explain one choice aloud.',
    image: './assets/story-vault.jpg',
    cefr: 'A1–B1',
    duration: '6 min',
    xpReward: 90,
    accent: '#1B3B31',
    players: 'Solo',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'Name one daily habit that keeps your body or mind healthy.',
      keywords1: ['sleep', 'walk', 'fruit', 'vegetable', 'water', 'music', 'read', 'bike', 'cycling', 'yoga', 'run', 'sport'],
      starterHint1: 'Example frame: "Walking outside keeps me healthy because fresh air helps me focus."',
      example1: 'Reading before bed helps me sleep peacefully after school.',
      echoPhrase: 'Healthy habits give me energy for speaking English.',
      echoTip: 'Stress the first syllable of "en-ergy" and "speak-ing".',
    },
  },
  {
    route: 'quiz',
    title: 'Press Room Quiz',
    shortTag: 'Timed quiz',
    category: 'exercise',
    description: 'Focused speaking prompts with configurable pacing and optional voice selection.',
    image: './assets/story-observatory.jpg',
    cefr: 'A1–B1',
    duration: '5 min',
    xpReward: 100,
    accent: '#7E1E1F',
    players: 'Solo',
    geniallyConnected: true,
    readinessPrompt: {
      question1: 'What polite sentence can you use if someone speaks English too quickly?',
      keywords1: ['again', 'repeat', 'slowly', 'sorry', 'please', 'pardon', 'could'],
      starterHint1: 'Example frame: "Could you say that again more slowly, please?"',
      example1: 'Sorry, could you repeat that sentence a little more slowly?',
      echoPhrase: 'Could you say that again, please?',
      echoTip: 'Clear, polite pacing matters more than speaking quickly.',
    },
  },
  {
    route: 'chatbot',
    title: 'SpeakMate Conversation Lab',
    shortTag: 'AI Coach',
    category: 'ai',
    description: 'Seven realistic scenarios with phrase scaffolding and a four-criterion speaking report.',
    image: './assets/story-music.jpg',
    cefr: 'A1–B1',
    duration: '10 min',
    xpReward: 130,
    accent: '#3E6B73',
    players: '1-on-1',
    geniallyConnected: false,
    readinessPrompt: {
      question1: 'Greet a student from another country as if meeting for the first time.',
      keywords1: ['hi', 'hello', 'hey', 'name', 'nice', 'meet', 'how', 'from', 'like'],
      starterHint1: 'Example frame: "Hello, nice to meet you. I enjoy music and sports — what about you?"',
      example1: 'Hi, my name is Maya. Nice to meet you — what hobbies do you enjoy?',
      echoPhrase: 'Nice to meet you. What do you like doing after school?',
      echoTip: 'Pairing your greeting with a simple question invites a real reply.',
    },
  },
];

export function getMissionByRoute(route: AppRoute): MissionCatalogItem | undefined {
  return MISSION_CATALOG.find((m) => m.route === route);
}
