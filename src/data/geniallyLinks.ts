import { GeniallyResource, BadgeDef } from '../types';

export const GENIALLY_RESOURCES: GeniallyResource[] = [
  {
    id: 'gen-matching',
    category: 'exercise',
    kind: 'matching',
    title: 'Activate Your Well-Being',
    subtitle: 'Interactive habit sorting & oral justification',
    url: 'https://view.genially.com/69832ab4ea29985eee3ee1de',
    nativeRoute: 'matching',
    cefrRange: 'A1–B1',
    duration: '6–8 min',
    pedagogyNote: 'Activates semantic categorization before learners justify choices aloud in complete sentences.',
  },
  {
    id: 'gen-quiz',
    category: 'exercise',
    kind: 'quiz',
    title: 'Press Room Rapid-Fire Quiz',
    subtitle: 'Timed visual choices with voice-response mode',
    url: 'https://view.genially.com/6523ae179526ee00126f4765',
    nativeRoute: 'quiz',
    cefrRange: 'A1–B1',
    duration: '5 min',
    pedagogyNote: 'Builds rapid lexical retrieval under gentle, adjustable time constraints to reduce hesitation.',
  },
  {
    id: 'gen-story',
    category: 'exercise',
    kind: 'story',
    title: 'The Key of Maplewood',
    subtitle: 'Branching scenario (Choose Your Own Story)',
    url: 'https://view.genially.com/68f8990ffe33fbdbbb906f0f',
    nativeRoute: 'story',
    cefrRange: 'A2–B1',
    duration: '8–12 min',
    pedagogyNote: 'Supports Self-Determination Theory (autonomy) via meaningful choices and narrative immersion.',
  },
  {
    id: 'gen-escape',
    category: 'game',
    kind: 'escape',
    title: 'Quest: Escape Room',
    subtitle: 'Solve riddle locks & speak the exit passphrase',
    url: 'https://view.genially.com/5b460004d5de275f9f00c7dc',
    nativeRoute: 'escape',
    cefrRange: 'A2–B1',
    duration: '12–15 min',
    pedagogyNote: 'Promotes mediation and cooperative negotiation of meaning in a low-stakes mystery context.',
  },
  {
    id: 'gen-jumanji',
    category: 'game',
    kind: 'jumanji',
    title: 'Board Game: Jumanji',
    subtitle: 'Dice-driven speaking safari for 1–4 players',
    url: 'https://view.genially.com/5c0e43c507be570d176e4c45',
    nativeRoute: 'jumanji',
    cefrRange: 'A1–B1',
    duration: '15–20 min',
    pedagogyNote: 'Replaces high-pressure cold calling with playful turn-taking and shared peer attention.',
  },
  {
    id: 'gen-roleplay',
    category: 'game',
    kind: 'roleplay',
    title: 'Role-Playing Arena',
    subtitle: 'Character missions, hidden twists & pair timers',
    url: 'https://view.genially.com/6964e6b0a4923de8b950119f',
    nativeRoute: 'roleplay',
    cefrRange: 'A2–B1',
    duration: '10–15 min',
    pedagogyNote: 'Lowers affective filter by letting teens speak through fictional personas rather than as themselves.',
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'first-step',
    title: 'Pathfinder',
    description: 'Complete your first speaking activity on English Practice Website.',
    icon: 'Compass',
    accent: 'emerald',
    xpBonus: 25,
  },
  {
    id: 'habit-architect',
    title: 'Habit Architect',
    description: 'Sort all 12 well-being cards accurately in Matching Studio.',
    icon: 'LayoutGrid',
    accent: 'emerald',
    xpBonus: 40,
  },
  {
    id: 'press-champ',
    title: 'Headline Ace',
    description: 'Score 80% or higher on any Rapid-Fire Newsprint Quiz.',
    icon: 'Zap',
    accent: 'red',
    xpBonus: 50,
  },
  {
    id: 'story-seeker',
    title: 'Key Keeper',
    description: 'Unlock 2 different endings in The Key of Maplewood.',
    icon: 'KeyRound',
    accent: 'amber',
    xpBonus: 60,
  },
  {
    id: 'escape-artist',
    title: 'Library Escapee',
    description: 'Unlock all 4 rooms in The Locked Library of Oakridge.',
    icon: 'LockOpen',
    accent: 'teal',
    xpBonus: 75,
  },
  {
    id: 'safari-runner',
    title: 'Safari Champion',
    description: 'Finish the Jumanji Speaking Safari board game.',
    icon: 'Dices',
    accent: 'amber',
    xpBonus: 60,
  },
  {
    id: 'stage-star',
    title: 'Stage Star',
    description: 'Complete a character mission in the Role-Playing Arena.',
    icon: 'Drama',
    accent: 'red',
    xpBonus: 45,
  },
  {
    id: 'voice-brave',
    title: 'Brave Voice',
    description: 'Finish a conversation in SpeakMate AI Chat Bot.',
    icon: 'Mic',
    accent: 'emerald',
    xpBonus: 60,
  },
  {
    id: 'diplomat-band',
    title: 'Band 4 Communicator',
    description: 'Achieve an overall Cambridge-style band of 4.0+ in AI feedback.',
    icon: 'Award',
    accent: 'amber',
    xpBonus: 90,
  },
  {
    id: 'polyglot-tour',
    title: 'World Explorer',
    description: 'Try 3 different real-life situations inside SpeakMate Studio.',
    icon: 'Globe2',
    accent: 'teal',
    xpBonus: 80,
  },
];

export const LEVEL_TITLES = [
  { minXp: 0, level: 1, title: 'Curious Starter', cefrHint: 'A1 Foundation' },
  { minXp: 150, level: 2, title: 'Warm-Up Speaker', cefrHint: 'A1 Solid' },
  { minXp: 350, level: 3, title: 'Path Explorer', cefrHint: 'A1 → A2 Bridge' },
  { minXp: 650, level: 4, title: 'Dialogue Builder', cefrHint: 'A2 Waystage' },
  { minXp: 1000, level: 5, title: 'Storyteller', cefrHint: 'A2+ Confident' },
  { minXp: 1450, level: 6, title: 'Global Guide', cefrHint: 'B1 Threshold' },
];

export function getLevelInfo(xp: number) {
  let current = LEVEL_TITLES[0];
  let next = LEVEL_TITLES[1];
  for (let i = 0; i < LEVEL_TITLES.length; i++) {
    if (xp >= LEVEL_TITLES[i].minXp) {
      current = LEVEL_TITLES[i];
      next = LEVEL_TITLES[i + 1] ?? {
        minXp: LEVEL_TITLES[i].minXp + 500,
        level: LEVEL_TITLES[i].level + 1,
        title: 'Master Speaker',
        cefrHint: 'B1+ Fluency',
      };
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const pct = Math.min(100, Math.round(((xp - current.minXp) / span) * 100));
  return { ...current, nextXp: next.minXp, progressPct: pct };
}
