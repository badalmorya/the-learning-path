import { CEFRLevel, SpeakingScoreRecord, UserProgress } from '../types';

export interface SharedSnapshot {
  v: 1;
  n: string; // displayName
  a: string; // avatarId
  g: number; // grade
  c: CEFRLevel;
  x: number; // xp
  s: number; // streakDays
  m: number; // minutesPracticedToday
  dg: number; // dailyGoalMinutes
  b: string[]; // badgesUnlocked
  ex: number; // completedExercises count
  st: string[]; // storyEndingsUnlocked
  gm: number; // gamesPlayed count
  ch: number; // chatSessionsCompleted count
  rd: { t: string; s: number; v: string }[]; // recent readiness checks
  sp: Pick<
    SpeakingScoreRecord,
    'title' | 'source' | 'level' | 'vocabulary' | 'grammar' | 'pronunciation' | 'interaction'
  >[];
  at: string; // ISO date
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function buildShareUrl(progress: UserProgress): string {
  const snapshot: SharedSnapshot = {
    v: 1,
    n: progress.displayName,
    a: progress.avatarId ?? 'beret',
    g: progress.grade ?? 7,
    c: progress.cefrLevel,
    x: progress.xp,
    s: progress.streakDays,
    m: progress.minutesPracticedToday,
    dg: progress.dailyGoalMinutes,
    b: progress.badgesUnlocked,
    ex: progress.completedExercises.length,
    st: progress.storyEndingsUnlocked,
    gm: progress.gamesPlayed.length,
    ch: progress.chatSessionsCompleted.length,
    rd: (progress.readinessHistory ?? []).slice(0, 4).map((r) => ({
      t: r.targetTitle,
      s: r.score,
      v: r.verdict,
    })),
    sp: progress.speakingHistory.slice(0, 6).map((r) => ({
      title: r.title,
      source: r.source,
      level: r.level,
      vocabulary: r.vocabulary,
      grammar: r.grammar,
      pronunciation: r.pronunciation,
      interaction: r.interaction,
    })),
    at: new Date().toISOString().slice(0, 10),
  };
  const encoded = toBase64Url(JSON.stringify(snapshot));
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('share', encoded);
  return url.toString();
}

export function readSharedSnapshot(): SharedSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = new URLSearchParams(window.location.search).get('share');
    if (!raw || raw.length > 16000) return null;
    const parsed = JSON.parse(fromBase64Url(raw)) as Partial<SharedSnapshot>;
    if (parsed.v !== 1 || typeof parsed.n !== 'string' || typeof parsed.x !== 'number') {
      return null;
    }
    return {
      v: 1,
      n: parsed.n.slice(0, 40),
      a: parsed.a ?? 'beret',
      g: typeof parsed.g === 'number' ? parsed.g : 7,
      c: parsed.c === 'A1' || parsed.c === 'B1' ? parsed.c : 'A2',
      x: Math.max(0, parsed.x),
      s: typeof parsed.s === 'number' ? parsed.s : 1,
      m: typeof parsed.m === 'number' ? parsed.m : 0,
      dg: typeof parsed.dg === 'number' ? parsed.dg : 15,
      b: Array.isArray(parsed.b) ? parsed.b.slice(0, 12) : [],
      ex: typeof parsed.ex === 'number' ? parsed.ex : 0,
      st: Array.isArray(parsed.st) ? parsed.st.slice(0, 4) : [],
      gm: typeof parsed.gm === 'number' ? parsed.gm : 0,
      ch: typeof parsed.ch === 'number' ? parsed.ch : 0,
      rd: Array.isArray(parsed.rd) ? parsed.rd.slice(0, 4) : [],
      sp: Array.isArray(parsed.sp) ? parsed.sp.slice(0, 6) : [],
      at: typeof parsed.at === 'string' ? parsed.at : '',
    };
  } catch {
    return null;
  }
}
