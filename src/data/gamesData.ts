export interface EscapeRoomStage {
  id: string;
  number: number;
  title: string;
  clueTitle: string;
  clueText: string;
  riddle: string;
  acceptedAnswers: string[];
  displayHint: string;
  speakingPrompt: string;
  color: string;
  icon: string;
}

export const ESCAPE_ROOM_STAGES: EscapeRoomStage[] = [
  {
    id: 'cipher-desk',
    number: 1,
    title: 'The Cipher Desk',
    clueTitle: 'Torn Note Inside the Atlas',
    clueText:
      'On the dusty oak desk sits an open world atlas with three underlined words: "BREAK", "A", "___". Next to it is a theater ticket wishing good luck to an actor.',
    riddle: 'Complete the famous English idiom meaning "good luck!" before a speaking test:',
    acceptedAnswers: ['leg', 'break a leg'],
    displayHint: 'A body part you walk with (3 letters).',
    speakingPrompt: 'Say the full idiom aloud AND encourage a friend before a presentation!',
    color: '#3AE08F',
    icon: 'Map',
  },
  {
    id: 'timeline-shelf',
    number: 2,
    title: 'The Timeline Shelf',
    clueTitle: 'Three Brass Book Spines',
    clueText:
      'The locked bookcase opens only if you pick the correct Past Simple irregular verb form for this librarian diary entry: "Yesterday, Sara ___ the secret map behind the dictionary."',
    riddle: 'Type or speak the missing irregular past verb of "FIND":',
    acceptedAnswers: ['found'],
    displayHint: 'Rhymes with "sound" (5 letters).',
    speakingPrompt: 'Make a full Past Simple sentence about something you found last week.',
    color: '#E69D45',
    icon: 'BookOpen',
  },
  {
    id: 'voice-gate',
    number: 3,
    title: 'The Echoing Voice Gate',
    clueTitle: 'Engraving on the Lantern',
    clueText:
      'A glowing emerald mirror whispers: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?"',
    riddle: 'Solve the classic riddle by typing or speaking the answer:',
    acceptedAnswers: ['map', 'a map'],
    displayHint: 'Travelers fold me to ask for directions (3 letters).',
    speakingPrompt: 'Speak a polite question asking for directions using your answer.',
    color: '#6BA0A8',
    icon: 'Mic',
  },
  {
    id: 'exit-door',
    number: 4,
    title: 'The Final Oakridge Seal',
    clueTitle: 'Combine Your Three Clues',
    clueText:
      'The golden padlock hums with power. On its dial are engraved the letters: "C O _ _ _ _ _ _ _". A plaque reads: "The real key to escaping silence in English is having the courage to..."',
    riddle: 'Type or speak the 1-word verb that completes the secret motto: "...speak with ___" (opposite of fear/doubt, starts with C) OR simply enter the 5-letter word "SPEAK"!',
    acceptedAnswers: ['speak', 'confidence', 'courage'],
    displayHint: 'Try the word "SPEAK" or "CONFIDENCE".',
    speakingPrompt: 'Deliver a victory sentence aloud: "I unlocked the library because I..."',
    color: '#C92E24',
    icon: 'KeyRound',
  },
];

export type TileType = 'start' | 'monologue' | 'duel' | 'taboo' | 'twister' | 'mystery' | 'vine' | 'mud' | 'finish';

export interface BoardTile {
  index: number;
  label: string;
  type: TileType;
  prompt: string;
  tip?: string;
  seconds?: number;
  moveDelta?: number;
}

export const JUMANJI_TILES: BoardTile[] = [
  { index: 0, label: 'Start Camp', type: 'start', prompt: 'Roll the dice to begin your Speaking Safari!' },
  { index: 1, label: '30s Spotlight', type: 'monologue', prompt: 'Describe your perfect Saturday morning in 4 connected sentences.', tip: 'Use: First, then, after that, finally.', seconds: 30 },
  { index: 2, label: 'Wild Vine!', type: 'vine', prompt: 'A friendly vine swings you ahead! Say "Thank you for the shortcut!" and jump +2 spaces.', moveDelta: 2 },
  { index: 3, label: 'Taboo Word', type: 'taboo', prompt: 'Describe "SMARTPHONE" for 20 seconds WITHOUT saying: phone, app, screen, or call.', seconds: 25 },
  { index: 4, label: 'Tongue Twister', type: 'twister', prompt: 'Say aloud 3 times smoothly: "Fresh fried fish, fresh fried fish, fresh fried fish!"', seconds: 20 },
  { index: 5, label: 'Role-Play Duel', type: 'duel', prompt: 'Convince your jungle guide (or partner) to stop for a 5-minute picnic.', tip: 'Use: "Could we...", "I feel...", "Good idea!"', seconds: 30 },
  { index: 6, label: 'Mystery Scroll', type: 'mystery', prompt: 'Answer aloud: If you could teleport anywhere after school today, where would you go and why?', seconds: 30 },
  { index: 7, label: 'River Mud', type: 'mud', prompt: 'Oh no, slippery mud! Give one polite apology ("I am sorry, we lost our map...") and step back -1.', moveDelta: -1 },
  { index: 8, label: '30s Spotlight', type: 'monologue', prompt: 'Talk about a movie, book, or game that always makes you laugh.', tip: 'Mention one character and why you like them.', seconds: 30 },
  { index: 9, label: 'Taboo Word', type: 'taboo', prompt: 'Describe "SCHOOL LIBRARY" WITHOUT saying: book, read, quiet, or shelf.', seconds: 25 },
  { index: 10, label: 'Tongue Twister', type: 'twister', prompt: 'Say aloud twice clearly: "She sells seashells by the seashore."', seconds: 20 },
  { index: 11, label: 'Jungle Bridge', type: 'vine', prompt: 'You explained directions clearly! Cross the golden bridge +2 spaces.', moveDelta: 2 },
  { index: 12, label: 'Role-Play Duel', type: 'duel', prompt: 'You are in a London café. Order a hot drink and ask for the Wi-Fi password politely.', seconds: 30 },
  { index: 13, label: 'Mystery Scroll', type: 'mystery', prompt: 'Tell a 3-sentence mini-story that includes: a backpack, a friendly cat, and a rainstorm.', seconds: 35 },
  { index: 14, label: '30s Spotlight', type: 'monologue', prompt: 'Compare two school subjects: which one is easier and which is more exciting?', tip: 'Use: easier than, more exciting, because.', seconds: 30 },
  { index: 15, label: 'Golden Crown', type: 'finish', prompt: 'SAFARI COMPLETE! Deliver a 15-second acceptance speech thanking your team!' },
];

export interface RolePlayMission {
  id: string;
  title: string;
  level: 'A2' | 'B1';
  setting: string;
  roleA: { name: string; goal: string; secretTwist: string };
  roleB: { name: string; goal: string; secretTwist: string };
  targetPhrases: string[];
  accent: string;
  emoji: string;
}

export const ROLEPLAY_MISSIONS: RolePlayMission[] = [
  {
    id: 'rp-cafe',
    title: 'The Rainy Day Café Mix-Up',
    level: 'A2',
    setting: 'A cozy café in Oxford during a sudden storm',
    roleA: {
      name: 'Customer',
      goal: 'Polite check: you ordered hot chocolate and a croissant, NOT iced tea.',
      secretTwist: 'You only have 10 minutes before your bus leaves!',
    },
    roleB: {
      name: 'Barista',
      goal: 'Apologize warmly, fix the order, and offer a small gesture.',
      secretTwist: 'The chocolate machine just finished heating — ready in 2 minutes!',
    },
    targetPhrases: ['Excuse me, I think there is a mistake', 'No problem at all', 'Could I please have...', 'Thank you for helping'],
    accent: '#E69D45',
    emoji: '☕',
  },
  {
    id: 'rp-museum',
    title: 'The Lost Backpack at the Museum',
    level: 'A2',
    setting: 'Natural History Museum information desk',
    roleA: {
      name: 'Tourist Teen',
      goal: 'Describe your missing green backpack and ask if anyone handed it in.',
      secretTwist: 'Inside is your sister’s birthday souvenir magnet!',
    },
    roleB: {
      name: 'Desk Volunteer',
      goal: 'Ask 3 clear checking questions (color, size, room) before returning it.',
      secretTwist: 'Two green backpacks were found today — make sure it is the right one!',
    },
    targetPhrases: ['I left it near...', 'What does it look like?', 'Could you describe...?', 'What a relief!'],
    accent: '#3AE08F',
    emoji: '🦕',
  },
  {
    id: 'rp-exchange',
    title: 'Planning the School Exchange Day',
    level: 'B1',
    setting: 'Student council meeting room',
    roleA: {
      name: 'Tour Coordinator',
      goal: 'Suggest taking visiting English students to the science museum & park.',
      secretTwist: 'The weather forecast predicts heavy rain after 2 PM!',
    },
    roleB: {
      name: 'Food & Fun Rep',
      goal: 'Negotiate a backup indoor plan and a budget-friendly lunch idea.',
      secretTwist: 'Two visitors are vegetarian — make sure lunch works for everyone.',
    },
    targetPhrases: ['I see your point, however...', 'What if we switched to...', 'Sounds like a fair compromise', 'How about...?'],
    accent: '#6BA0A8',
    emoji: '🌍',
  },
  {
    id: 'rp-podcast',
    title: 'Live Teen Podcast Interview',
    level: 'B1',
    setting: 'School radio studio ("Voices in English")',
    roleA: {
      name: 'Podcast Host',
      goal: 'Open warmly, ask 2 open-ended questions, and react enthusiastically.',
      secretTwist: 'Wrap up within 90 seconds with a fun rapid-fire question!',
    },
    roleB: {
      name: 'Young Inventor Guest',
      goal: 'Explain your eco-friendly invention clearly so middle school listeners care.',
      secretTwist: 'Your invention once failed hilariously during testing — share the story!',
    },
    targetPhrases: ['Welcome to the show!', 'What inspired you to...', 'That’s a great question', 'To sum up...'],
    accent: '#C92E24',
    emoji: '🎙️',
  },
];
