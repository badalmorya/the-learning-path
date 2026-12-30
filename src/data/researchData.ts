export const CEFR_FGOS_MATRIX = [
  {
    grade: 'Grades 5–6',
    ages: '11–12 yrs',
    cefr: 'A1 → Low A2',
    monologue: '3–6 coherent sentences',
    dialogue: 'Greetings, requests, shopping, simple Q&A',
    platformTools: 'Well-Being Matching (A1/A2), Everyday Quiz, Jumanji Safari',
  },
  {
    grade: 'Grades 7–8',
    ages: '13–14 yrs',
    cefr: 'A2 Waystage',
    monologue: '8–10 connected sentences',
    dialogue: 'Making plans, travel, hotel, describing experiences',
    platformTools: 'The Key of Maplewood, Locked Library Escape Room, SpeakMate (5 situations)',
  },
  {
    grade: 'Grade 9 (OGE)',
    ages: '14–15 yrs',
    cefr: 'A2+ → B1',
    monologue: '10–12+ sentences (~1.5–2 min)',
    dialogue: 'Spontaneous discussion, negotiation, justifying viewpoints',
    platformTools: 'Eco-Heroes (B1), Debate Quiz, Role-Play Arena, Summer Course Interview Bot',
  },
];

export const SDT_MAPPING = [
  {
    need: 'Autonomy',
    theory: 'Self-determined choice & personal agency over learning path (Deci & Ryan).',
    feature: 'CEFR level selector (A1/A2/B1), choose-your-own-story branches, 7 selectable AI scenarios, approach cards, muteable timer pressure.',
    color: '#3AE08F',
  },
  {
    need: 'Competence',
    theory: 'Optimal challenge, clear goals, safe-to-fail retries & informative feedback.',
    feature: 'Cambridge 0–5 band rubric, instant phrase upgrades, XP progression, 10 milestone badges, adjustable speech speed (0.8x–1.1x).',
    color: '#E69D45',
  },
  {
    need: 'Relatedness',
    theory: 'Social connection, teamwork & feeling understood without ridicule.',
    feature: 'Sara & Milo collaborative narrative, 1–4 player Jumanji hot-seat mode, character Role-Play duels, supportive peer AI personas.',
    color: '#6BA0A8',
  },
];

// Clearly marked illustrative template showing how a researcher would plot an 8-week school study
export const SAMPLE_COHORT_DATA = {
  className: 'Grade 8A Demo Cohort (Illustrative Template, n = 24)',
  weeks: [
    { week: 'Wk 1', speakingScore: 2.4, anxietyFLCAS: 3.7, wtcIndex: 2.2 },
    { week: 'Wk 2', speakingScore: 2.6, anxietyFLCAS: 3.4, wtcIndex: 2.6 },
    { week: 'Wk 3', speakingScore: 2.9, anxietyFLCAS: 3.1, wtcIndex: 3.0 },
    { week: 'Wk 4', speakingScore: 3.2, anxietyFLCAS: 2.9, wtcIndex: 3.3 },
    { week: 'Wk 5', speakingScore: 3.4, anxietyFLCAS: 2.7, wtcIndex: 3.6 },
    { week: 'Wk 6', speakingScore: 3.7, anxietyFLCAS: 2.5, wtcIndex: 3.9 },
    { week: 'Wk 7', speakingScore: 3.9, anxietyFLCAS: 2.3, wtcIndex: 4.1 },
    { week: 'Wk 8', speakingScore: 4.1, anxietyFLCAS: 2.2, wtcIndex: 4.3 },
  ],
  bandDistribution: [
    { band: 'Vocab', pre: 2.5, post: 3.9 },
    { band: 'Grammar', pre: 2.3, post: 3.6 },
    { band: 'Pronunc.', pre: 2.4, post: 3.8 },
    { band: 'Interaction', pre: 2.1, post: 4.1 },
  ],
};

export const BIBLIOGRAPHY = [
  {
    author: 'Council of Europe (2020)',
    title: 'Common European Framework of Reference for Languages: Companion Volume',
    note: 'Action-oriented spoken interaction descriptors (A1–B1) and mediation.',
    url: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
  },
  {
    author: 'Cambridge Assessment English',
    title: 'A2 Key (KET) & B1 Preliminary (PET) Speaking Assessment Scales',
    note: '0–5 analytical band criteria for Grammar & Vocabulary, Pronunciation, Interactive Communication, and Discourse Management.',
    url: 'https://www.cambridgeenglish.org/',
  },
  {
    author: 'Deci, E. L., & Ryan, R. M.',
    title: 'Self-Determination Theory (SDT): Autonomy, Competence, and Relatedness',
    note: 'Foundational framework for intrinsically motivating gamified instruction.',
    url: 'https://selfdeterminationtheory.org/',
  },
  {
    author: 'Horwitz, E. K., Horwitz, M. B., & Cope, J. (1986)',
    title: 'Foreign Language Classroom Anxiety (FLCAS)',
    note: 'Validated measurement model for reducing adolescent speaking anxiety.',
    url: 'https://www.jstor.org/stable/327317',
  },
  {
    author: 'Zhang, S., & Hasim, Z. (2023)',
    title: 'Gamification in EFL/ESL Instruction: A Systematic Review',
    note: 'Highlights anxiety reduction, engagement, and the novelty-effect gap addressed by rotating packs.',
    url: 'https://www.frontiersin.org/',
  },
  {
    author: 'Alnujaidi, S. (2025)',
    title: 'Digital Gamification & Productive Speaking Competence in Secondary EFL',
    note: 'Recent synthesis connecting instant feedback loops with Willingness to Communicate (WTC).',
    url: 'https://scholar.google.com/',
  },
  {
    author: 'MDN Web Docs',
    title: 'Web Speech API — SpeechRecognition & SpeechSynthesis Specification',
    note: 'Cross-browser implementation guidelines and graceful fallback design.',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API',
  },
];
