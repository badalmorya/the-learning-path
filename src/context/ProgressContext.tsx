import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  CEFRLevel,
  ReadinessResult,
  SavedPlayerProfile,
  SpeakingScoreRecord,
  UserProgress,
} from '../types';
import { BADGES } from '../data/geniallyLinks';
import { sfx } from '../utils/audio';

const STORAGE_KEY = 'the-learning-path-progress-v1';

const TODAY = () => new Date().toISOString().slice(0, 10);

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streakDays: 1,
  lastActiveDate: TODAY(),
  cefrLevel: 'A2',
  soundEnabled: true,
  displayName: 'Explorer',
  completedExercises: [],
  storyEndingsUnlocked: [],
  gamesPlayed: [],
  chatSessionsCompleted: [],
  badgesUnlocked: [],
  speakingHistory: [],
  dailyGoalMinutes: 15,
  minutesPracticedToday: 0,
  isLoggedIn: false,
  role: 'student',
  avatarId: 'beret',
  grade: 7,
  classCode: '',
  moodLevel: 3,
  readinessHistory: [],
  savedProfiles: [
    {
      id: 'preset-anna',
      displayName: 'Anna (Demo)',
      avatarId: 'beret',
      grade: 8,
      classCode: 'ENG-8A',
      cefrLevel: 'A2',
      xp: 785,
      streakDays: 6,
      role: 'student',
      dailyGoalMinutes: 15,
      moodLevel: 4,
    },
    {
      id: 'preset-milo',
      displayName: 'Milo',
      avatarId: 'scout',
      grade: 6,
      classCode: 'ENG-6B',
      cefrLevel: 'A1',
      xp: 310,
      streakDays: 3,
      role: 'student',
      dailyGoalMinutes: 10,
      moodLevel: 3,
    },
  ],
};

interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  accent: 'emerald' | 'amber' | 'red' | 'teal';
}

interface ProgressContextValue {
  progress: UserProgress;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  setCefrLevel: (level: CEFRLevel) => void;
  toggleSound: () => void;
  setDisplayName: (name: string) => void;
  awardXp: (amount: number, reason: string, minutes?: number) => void;
  markExerciseComplete: (id: string, xpReward: number, label: string, score?: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>) => void;
  unlockStoryEnding: (endingId: string, xpReward: number, title: string) => void;
  markGamePlayed: (gameId: string, xpReward: number, title: string, score?: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>) => void;
  recordChatSession: (situationId: string, xpReward: number, score: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>) => void;
  resetProgress: () => void;
  loadDemoLearner: () => void;
  loginPlayer: (profile: {
    displayName: string;
    avatarId: string;
    grade: number;
    classCode?: string;
    cefrLevel: CEFRLevel;
    role: 'student' | 'teacher';
    dailyGoalMinutes: number;
    moodLevel: number;
  }) => void;
  switchProfile: (profileId: string) => void;
  logoutPlayer: () => void;
  updateMood: (mood: number) => void;
  recordReadinessResult: (res: ReadinessResult) => void;
  celebrate: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadInitial(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = TODAY();
    const sameDay = parsed.lastActiveDate === today;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      minutesPracticedToday: sameDay ? (parsed.minutesPracticedToday ?? 0) : 0,
      lastActiveDate: today,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(loadInitial);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const celebrate = useCallback(() => {
    try {
      confetti({
        particleCount: 65,
        spread: 68,
        origin: { y: 0.72 },
        colors: ['#3AE08F', '#E69D45', '#16302B', '#C92E24', '#6BA0A8'],
      });
    } catch {
      // ignore
    }
  }, []);

  const maybeGrantBadges = useCallback(
    (next: UserProgress): UserProgress => {
      const unlocked = new Set(next.badgesUnlocked);
      let bonusXp = 0;

      const grant = (id: string) => {
        if (!unlocked.has(id)) {
          unlocked.add(id);
          const def = BADGES.find((b) => b.id === id);
          if (def) {
            bonusXp += def.xpBonus;
            pushToast({
              title: `Badge Unlocked: ${def.title}!`,
              subtitle: `+${def.xpBonus} bonus XP — ${def.description}`,
              accent: def.accent,
            });
          }
        }
      };

      const totalDone =
        next.completedExercises.length +
        next.storyEndingsUnlocked.length +
        next.gamesPlayed.length +
        next.chatSessionsCompleted.length;

      if (totalDone >= 1) grant('first-step');
      if (next.completedExercises.includes('matching:well-being')) grant('habit-architect');
      if (next.completedExercises.some((id) => id.startsWith('quiz-ace:'))) grant('press-champ');
      if (next.storyEndingsUnlocked.length >= 2) grant('story-seeker');
      if (next.gamesPlayed.includes('escape-library')) grant('escape-artist');
      if (next.gamesPlayed.includes('jumanji-safari')) grant('safari-runner');
      if (next.gamesPlayed.some((id) => id.startsWith('roleplay:'))) grant('stage-star');
      if (next.chatSessionsCompleted.length >= 1) grant('voice-brave');
      if (next.chatSessionsCompleted.length >= 3) grant('polyglot-tour');
      if (
        next.speakingHistory.some(
          (r) => (r.vocabulary + r.grammar + r.pronunciation + r.interaction) / 4 >= 4.0
        )
      ) {
        grant('diplomat-band');
      }

      if (bonusXp > 0) {
        return {
          ...next,
          xp: next.xp + bonusXp,
          badgesUnlocked: Array.from(unlocked),
        };
      }
      return next;
    },
    [pushToast]
  );

  const setCefrLevel = useCallback((level: CEFRLevel) => {
    setProgress((p) => {
      sfx.click(p.soundEnabled);
      return { ...p, cefrLevel: level };
    });
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
  }, []);

  const setDisplayName = useCallback((name: string) => {
    setProgress((p) => ({ ...p, displayName: name.trim() || 'Explorer' }));
  }, []);

  const awardXp = useCallback(
    (amount: number, reason: string, minutes = 2) => {
      setProgress((p) => {
        sfx.correct(p.soundEnabled);
        return {
          ...p,
          xp: p.xp + amount,
          minutesPracticedToday: p.minutesPracticedToday + minutes,
        };
      });
      pushToast({ title: `+${amount} XP earned`, subtitle: reason, accent: 'emerald' });
    },
    [pushToast]
  );

  const markExerciseComplete = useCallback(
    (
      id: string,
      xpReward: number,
      label: string,
      score?: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>
    ) => {
      setProgress((p) => {
        sfx.unlock(p.soundEnabled);
        const already = p.completedExercises.includes(id);
        const gained = already ? Math.round(xpReward * 0.4) : xpReward;
        const history = score
          ? [{ ...score, id: `sc-${Date.now()}`, timestamp: new Date().toISOString() }, ...p.speakingHistory].slice(0, 30)
          : p.speakingHistory;
        const updated = maybeGrantBadges({
          ...p,
          xp: p.xp + gained,
          minutesPracticedToday: p.minutesPracticedToday + 4,
          completedExercises: already ? p.completedExercises : [...p.completedExercises, id],
          speakingHistory: history,
        });
        pushToast({
          title: already ? `Practice Bonus +${gained} XP` : `${label} (+${gained} XP)`,
          subtitle: 'Progress saved to your Learning Path.',
          accent: 'emerald',
        });
        return updated;
      });
      celebrate();
    },
    [maybeGrantBadges, pushToast, celebrate]
  );

  const unlockStoryEnding = useCallback(
    (endingId: string, xpReward: number, title: string) => {
      setProgress((p) => {
        sfx.unlock(p.soundEnabled);
        const isNew = !p.storyEndingsUnlocked.includes(endingId);
        const gained = isNew ? xpReward : 25;
        const updated = maybeGrantBadges({
          ...p,
          xp: p.xp + gained,
          minutesPracticedToday: p.minutesPracticedToday + 5,
          storyEndingsUnlocked: isNew ? [...p.storyEndingsUnlocked, endingId] : p.storyEndingsUnlocked,
          speakingHistory: [
            {
              id: `sc-${Date.now()}`,
              timestamp: new Date().toISOString(),
              source: 'story' as const,
              title: `Story: ${title}`,
              level: p.cefrLevel,
              vocabulary: 3.5,
              grammar: 3.5,
              pronunciation: 3.5,
              interaction: 4.0,
            },
            ...p.speakingHistory,
          ].slice(0, 30),
        });
        pushToast({
          title: isNew ? `Story Ending Unlocked: ${title}` : `Replayed: ${title}`,
          subtitle: `+${gained} XP earned`,
          accent: 'amber',
        });
        return updated;
      });
      celebrate();
    },
    [maybeGrantBadges, pushToast, celebrate]
  );

  const markGamePlayed = useCallback(
    (
      gameId: string,
      xpReward: number,
      title: string,
      score?: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>
    ) => {
      setProgress((p) => {
        sfx.unlock(p.soundEnabled);
        const isNew = !p.gamesPlayed.includes(gameId);
        const gained = isNew ? xpReward : Math.round(xpReward * 0.5);
        const history = score
          ? [{ ...score, id: `sc-${Date.now()}`, timestamp: new Date().toISOString() }, ...p.speakingHistory].slice(0, 30)
          : p.speakingHistory;
        const updated = maybeGrantBadges({
          ...p,
          xp: p.xp + gained,
          minutesPracticedToday: p.minutesPracticedToday + 6,
          gamesPlayed: isNew ? [...p.gamesPlayed, gameId] : p.gamesPlayed,
          speakingHistory: history,
        });
        pushToast({
          title: `${title} Complete!`,
          subtitle: `+${gained} XP added to your profile.`,
          accent: 'teal',
        });
        return updated;
      });
      celebrate();
    },
    [maybeGrantBadges, pushToast, celebrate]
  );

  const recordChatSession = useCallback(
    (
      situationId: string,
      xpReward: number,
      score: Omit<SpeakingScoreRecord, 'id' | 'timestamp'>
    ) => {
      setProgress((p) => {
        sfx.unlock(p.soundEnabled);
        const isNew = !p.chatSessionsCompleted.includes(situationId);
        const updated = maybeGrantBadges({
          ...p,
          xp: p.xp + xpReward,
          minutesPracticedToday: p.minutesPracticedToday + 5,
          chatSessionsCompleted: isNew ? [...p.chatSessionsCompleted, situationId] : p.chatSessionsCompleted,
          speakingHistory: [
            { ...score, id: `sc-${Date.now()}`, timestamp: new Date().toISOString() },
            ...p.speakingHistory,
          ].slice(0, 30),
        });
        pushToast({
          title: `Feedback Report Ready! (+${xpReward} XP)`,
          subtitle: `Overall Band ${(((score.vocabulary + score.grammar + score.pronunciation + score.interaction) / 4)).toFixed(1)} / 5.0`,
          accent: 'emerald',
        });
        return updated;
      });
      celebrate();
    },
    [maybeGrantBadges, pushToast, celebrate]
  );

  const loadDemoLearner = useCallback(() => {
    const sample: UserProgress = {
      xp: 785,
      streakDays: 6,
      lastActiveDate: TODAY(),
      cefrLevel: 'A2',
      soundEnabled: true,
      displayName: 'Anna (Demo)',
      completedExercises: ['matching:well-being', 'quiz-ace:everyday-press'],
      storyEndingsUnlocked: ['music-room', 'rooftop-observatory'],
      gamesPlayed: ['escape-library', 'roleplay:rp-cafe'],
      chatSessionsCompleted: ['foreign-teen', 'hotel-booking', 'asking-directions'],
      badgesUnlocked: ['first-step', 'habit-architect', 'press-champ', 'story-seeker', 'escape-artist', 'stage-star', 'voice-brave', 'diplomat-band', 'polyglot-tour'],
      dailyGoalMinutes: 15,
      minutesPracticedToday: 12,
      speakingHistory: [
        { id: 'd1', timestamp: new Date(Date.now() - 86400000 * 1).toISOString(), source: 'chatbot', title: 'Asking for Directions', level: 'A2', vocabulary: 4.0, grammar: 3.5, pronunciation: 4.0, interaction: 4.5 },
        { id: 'd2', timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), source: 'chatbot', title: 'Booking a Hotel', level: 'A2', vocabulary: 3.5, grammar: 3.5, pronunciation: 3.5, interaction: 4.0 },
        { id: 'd3', timestamp: new Date(Date.now() - 86400000 * 3).toISOString(), source: 'story', title: 'Story: Rooftop Observatory', level: 'A2', vocabulary: 3.5, grammar: 3.0, pronunciation: 3.5, interaction: 3.5 },
        { id: 'd4', timestamp: new Date(Date.now() - 86400000 * 5).toISOString(), source: 'matching', title: 'Activate Your Well-Being', level: 'A2', vocabulary: 3.5, grammar: 3.0, pronunciation: 3.0, interaction: 3.0 },
      ],
    };
    setProgress(sample);
    pushToast({ title: 'Demo Profile Loaded', subtitle: 'Showing sample Grade 8 learner progress (Anna).', accent: 'amber' });
  }, [pushToast]);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    pushToast({ title: 'Progress Reset', subtitle: 'Ready for a fresh learner journey.', accent: 'teal' });
  }, [pushToast]);

  const loginPlayer = useCallback(
    (profile: {
      displayName: string;
      avatarId: string;
      grade: number;
      classCode?: string;
      cefrLevel: CEFRLevel;
      role: 'student' | 'teacher';
      dailyGoalMinutes: number;
      moodLevel: number;
    }) => {
      const cleanName = profile.displayName.trim() || 'Explorer';
      setProgress((p) => {
        sfx.unlock(p.soundEnabled);
        const existing = (p.savedProfiles ?? []).filter(
          (sp) => sp.displayName.toLowerCase() !== cleanName.toLowerCase()
        );
        const nextSaved: SavedPlayerProfile = {
          id: `prof-${Date.now()}`,
          displayName: cleanName,
          avatarId: profile.avatarId,
          grade: profile.grade,
          classCode: profile.classCode?.trim() || '',
          cefrLevel: profile.cefrLevel,
          xp: p.xp,
          streakDays: Math.max(1, p.streakDays),
          role: profile.role,
          dailyGoalMinutes: profile.dailyGoalMinutes,
          moodLevel: profile.moodLevel,
        };
        return {
          ...p,
          isLoggedIn: true,
          displayName: cleanName,
          avatarId: profile.avatarId,
          grade: profile.grade,
          classCode: profile.classCode?.trim() || '',
          cefrLevel: profile.cefrLevel,
          role: profile.role,
          dailyGoalMinutes: profile.dailyGoalMinutes,
          moodLevel: profile.moodLevel,
          savedProfiles: [nextSaved, ...existing].slice(0, 6),
        };
      });
      pushToast({
        title: `Welcome, ${cleanName}!`,
        subtitle: `Pick a game — our AI Coach will check when you're ready.`,
        accent: 'emerald',
      });
    },
    [pushToast]
  );

  const switchProfile = useCallback(
    (profileId: string) => {
      setProgress((p) => {
        const found = (p.savedProfiles ?? []).find((sp) => sp.id === profileId);
        if (!found) return p;
        sfx.unlock(p.soundEnabled);
        pushToast({
          title: `Signed in as ${found.displayName}`,
          subtitle: `Grade ${found.grade} · CEFR ${found.cefrLevel}`,
          accent: 'amber',
        });
        if (found.id === 'preset-anna') {
          return {
            ...p,
            isLoggedIn: true,
            displayName: found.displayName,
            avatarId: found.avatarId,
            grade: found.grade,
            classCode: found.classCode,
            cefrLevel: found.cefrLevel,
            role: found.role,
            dailyGoalMinutes: found.dailyGoalMinutes,
            moodLevel: found.moodLevel,
            xp: Math.max(p.xp, 785),
            streakDays: Math.max(p.streakDays, 6),
            completedExercises: p.completedExercises.length
              ? p.completedExercises
              : ['matching:well-being', 'quiz-ace:everyday-press'],
            storyEndingsUnlocked: p.storyEndingsUnlocked.length
              ? p.storyEndingsUnlocked
              : ['music-room', 'rooftop-observatory'],
            gamesPlayed: p.gamesPlayed.length
              ? p.gamesPlayed
              : ['escape-library', 'roleplay:rp-cafe'],
            chatSessionsCompleted: p.chatSessionsCompleted.length
              ? p.chatSessionsCompleted
              : ['foreign-teen', 'hotel-booking', 'asking-directions'],
            badgesUnlocked: p.badgesUnlocked.length
              ? p.badgesUnlocked
              : ['first-step', 'habit-architect', 'press-champ', 'story-seeker', 'escape-artist', 'stage-star', 'voice-brave', 'diplomat-band', 'polyglot-tour'],
          };
        }
        return {
          ...p,
          isLoggedIn: true,
          displayName: found.displayName,
          avatarId: found.avatarId,
          grade: found.grade,
          classCode: found.classCode,
          cefrLevel: found.cefrLevel,
          role: found.role,
          dailyGoalMinutes: found.dailyGoalMinutes,
          moodLevel: found.moodLevel,
          xp: Math.max(found.xp, 0),
          streakDays: found.streakDays,
        };
      });
    },
    [pushToast]
  );

  const logoutPlayer = useCallback(() => {
    setProgress((p) => ({ ...p, isLoggedIn: false }));
    pushToast({
      title: 'Signed out',
      subtitle: 'Pick or create a player profile anytime.',
      accent: 'teal',
    });
  }, [pushToast]);

  const updateMood = useCallback((mood: number) => {
    setProgress((p) => {
      sfx.click(p.soundEnabled);
      return { ...p, moodLevel: mood };
    });
  }, []);

  const recordReadinessResult = useCallback(
    (res: ReadinessResult) => {
      setProgress((p) => {
        const bonus = res.verdict === 'primed' ? 20 : res.verdict === 'ready' ? 10 : 5;
        if (res.verdict === 'primed') sfx.unlock(p.soundEnabled);
        else sfx.correct(p.soundEnabled);
        return {
          ...p,
          xp: p.xp + bonus,
          moodLevel: res.moodLevel,
          readinessHistory: [res, ...(p.readinessHistory ?? [])].slice(0, 20),
        };
      });
    },
    []
  );

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toasts,
        dismissToast,
        setCefrLevel,
        toggleSound,
        setDisplayName,
        awardXp,
        markExerciseComplete,
        unlockStoryEnding,
        markGamePlayed,
        recordChatSession,
        resetProgress,
        loadDemoLearner,
        loginPlayer,
        switchProfile,
        logoutPlayer,
        updateMood,
        recordReadinessResult,
        celebrate,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
