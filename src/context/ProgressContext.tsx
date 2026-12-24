'use client';

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import {
  ActiveExamSession,
  ErrorCategory,
  ErrorRecord,
  ExamTheme,
  FlashcardSrsState,
  MockExamResult,
} from '@/types/accounting';

export interface QcmAttemptRecord {
  questionId: string;
  theme: ExamTheme;
  attempts: number;
  correctCount: number;
  lastCorrect: boolean;
  lastAttemptAt: string;
}

export interface DocumentNote {
  docPath: string;
  note: string;
  priority: 'Indispensable' | 'À revoir' | 'Maîtrisé';
  updatedAt: string;
}

interface UserProgressState {
  themeMode: 'light' | 'dark';
  completedChapters: string[];
  chapterQuizScores: Record<string, number>;
  qcmHistory: Record<string, QcmAttemptRecord>;
  exercisesSolved: number;
  exercisesByLevel: Record<number, number>;
  mentalCalcsSolved: number;
  mentalCalcStreak: number;
  flashcardsSrs: Record<string, FlashcardSrsState>;
  masteredAccounts: string[];
  errors: ErrorRecord[];
  mockExams: MockExamResult[];
  activeExam: ActiveExamSession | null;
  documentNotes: Record<string, DocumentNote>;
}

const LEGACY_STORAGE_KEY = 'atelier_comptable_l1_sorbonne_next_v1';
const THEME_KEY = 'atelier_comptable_theme';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error' | 'offline';

const DEFAULT_STATE: UserProgressState = {
  themeMode: 'light',
  completedChapters: [],
  chapterQuizScores: {},
  qcmHistory: {},
  exercisesSolved: 0,
  exercisesByLevel: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  mentalCalcsSolved: 0,
  mentalCalcStreak: 0,
  flashcardsSrs: {},
  masteredAccounts: [],
  errors: [],
  mockExams: [],
  activeExam: null,
  documentNotes: {},
};

interface ProgressContextValue {
  state: UserProgressState;
  hydrated: boolean;
  user: SessionUser | null;
  syncStatus: SyncStatus;
  logout: () => Promise<void>;
  toggleThemeMode: () => void;
  toggleChapterCompleted: (chapterId: string) => void;
  recordChapterQuiz: (chapterId: string, scorePct: number) => void;
  recordQcmAttempt: (questionId: string, theme: ExamTheme, isCorrect: boolean) => void;
  recordExerciseSuccess: (level: number) => void;
  recordMentalCalcResult: (isCorrect: boolean) => void;
  reviewFlashcard: (cardId: string, quality: 'again' | 'hard' | 'good' | 'easy') => void;
  toggleMasteredAccount: (code: string) => void;
  logError: (entry: Omit<ErrorRecord, 'id' | 'count' | 'lastFailedAt' | 'resolved'>) => void;
  updateErrorCategory: (errorId: string, category: ErrorCategory) => void;
  markErrorResolved: (errorId: string, resolved?: boolean) => void;
  saveActiveExam: (session: ActiveExamSession | null) => void;
  recordMockExam: (result: Omit<MockExamResult, 'id' | 'date'>) => MockExamResult;
  saveDocumentNote: (docPath: string, note: string, priority: DocumentNote['priority']) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestState = useRef<UserProgressState>(DEFAULT_STATE);
  const dirty = useRef(false);

  // Chargement : progression propre à l’utilisateur connecté (base Postgres)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const savedTheme = (typeof window !== 'undefined' && localStorage.getItem(THEME_KEY)) as 'light' | 'dark' | null;
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        if (!res.ok) {
          if (!cancelled && savedTheme) setState((prev) => ({ ...prev, themeMode: savedTheme }));
          return;
        }
        const payload = (await res.json()) as {
          user: SessionUser;
          data: Partial<UserProgressState>;
          exists: boolean;
        };
        if (cancelled) return;
        setUser(payload.user);

        let data: Partial<UserProgressState> = payload.data ?? {};
        // Migration unique de l’ancienne progression locale (avant les comptes)
        if (!payload.exists) {
          const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
          if (legacy) {
            try {
              data = JSON.parse(legacy);
              dirty.current = true;
            } catch {
              /* ignore */
            }
          }
        }
        localStorage.removeItem(LEGACY_STORAGE_KEY);
        setState({ ...DEFAULT_STATE, ...data, themeMode: savedTheme ?? data.themeMode ?? 'light' });
      } catch (err) {
        console.error('Chargement de la progression impossible :', err);
        if (!cancelled) setSyncStatus('offline');
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const flushSave = useCallback(async (useBeacon = false) => {
    if (!dirty.current) return;
    dirty.current = false;
    const body = JSON.stringify({ data: latestState.current });
    if (useBeacon && typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon('/api/progress', new Blob([body], { type: 'application/json' }));
      return;
    }
    setSyncStatus('saving');
    try {
      const res = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSyncStatus('saved');
    } catch (err) {
      console.error('Sauvegarde de la progression impossible :', err);
      dirty.current = true;
      setSyncStatus('error');
    }
  }, []);

  // Sauvegarde automatique (anti-rebond 1,5 s) + application du thème
  useEffect(() => {
    latestState.current = state;
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', state.themeMode);
      localStorage.setItem(THEME_KEY, state.themeMode);
    }
    if (!hydrated || !user) return;
    dirty.current = true;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      void flushSave();
    }, 1500);
  }, [state, hydrated, user, flushSave]);

  // Sauvegarde immédiate à la fermeture / mise en arrière-plan de l’onglet
  useEffect(() => {
    if (!user) return;
    const onHide = () => {
      if (document.visibilityState === 'hidden') void flushSave(true);
    };
    const onUnload = () => void flushSave(true);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onUnload);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onUnload);
    };
  }, [user, flushSave]);

  const logout = useCallback(async () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    await flushSave();
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  }, [flushSave]);

  const toggleThemeMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const toggleChapterCompleted = useCallback((chapterId: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
      };
    });
  }, []);

  const recordChapterQuiz = useCallback((chapterId: string, scorePct: number) => {
    setState((prev) => ({
      ...prev,
      chapterQuizScores: {
        ...prev.chapterQuizScores,
        [chapterId]: Math.max(prev.chapterQuizScores[chapterId] ?? 0, scorePct),
      },
    }));
  }, []);

  const recordQcmAttempt = useCallback((questionId: string, theme: ExamTheme, isCorrect: boolean) => {
    setState((prev) => {
      const existing = prev.qcmHistory[questionId];
      const nextRecord: QcmAttemptRecord = {
        questionId,
        theme,
        attempts: (existing?.attempts ?? 0) + 1,
        correctCount: (existing?.correctCount ?? 0) + (isCorrect ? 1 : 0),
        lastCorrect: isCorrect,
        lastAttemptAt: new Date().toISOString(),
      };
      // If answered correctly and existed in errors, mark resolved
      const updatedErrors = isCorrect
        ? prev.errors.map((e) => (e.questionId === questionId ? { ...e, resolved: true } : e))
        : prev.errors;

      return {
        ...prev,
        qcmHistory: {
          ...prev.qcmHistory,
          [questionId]: nextRecord,
        },
        errors: updatedErrors,
      };
    });
  }, []);

  const recordExerciseSuccess = useCallback((level: number) => {
    setState((prev) => ({
      ...prev,
      exercisesSolved: prev.exercisesSolved + 1,
      exercisesByLevel: {
        ...prev.exercisesByLevel,
        [level]: (prev.exercisesByLevel[level] ?? 0) + 1,
      },
    }));
  }, []);

  const recordMentalCalcResult = useCallback((isCorrect: boolean) => {
    setState((prev) => ({
      ...prev,
      mentalCalcsSolved: isCorrect ? prev.mentalCalcsSolved + 1 : prev.mentalCalcsSolved,
      mentalCalcStreak: isCorrect ? prev.mentalCalcStreak + 1 : 0,
    }));
  }, []);

  const reviewFlashcard = useCallback((cardId: string, quality: 'again' | 'hard' | 'good' | 'easy') => {
    setState((prev) => {
      const cur = prev.flashcardsSrs[cardId] ?? {
        box: 1 as const,
        nextReviewAt: 0,
        reviewCount: 0,
        lapses: 0,
      };
      let nextBox: 1 | 2 | 3 | 4 | 5 = cur.box;
      let delayMinutes = 5;

      if (quality === 'again') {
        nextBox = 1;
        delayMinutes = 2;
      } else if (quality === 'hard') {
        nextBox = Math.max(1, cur.box) as 1 | 2 | 3 | 4 | 5;
        delayMinutes = 30;
      } else if (quality === 'good') {
        nextBox = Math.min(5, cur.box + 1) as 1 | 2 | 3 | 4 | 5;
        const intervals = [0, 60, 720, 2880, 7200, 20160]; // 1h, 12h, 2d, 5d, 14d
        delayMinutes = intervals[nextBox];
      } else {
        nextBox = Math.min(5, cur.box + 2) as 1 | 2 | 3 | 4 | 5;
        delayMinutes = 10080; // 7d
      }

      return {
        ...prev,
        flashcardsSrs: {
          ...prev.flashcardsSrs,
          [cardId]: {
            box: nextBox,
            nextReviewAt: Date.now() + delayMinutes * 60 * 1000,
            reviewCount: cur.reviewCount + 1,
            lapses: quality === 'again' ? cur.lapses + 1 : cur.lapses,
          },
        },
      };
    });
  }, []);

  const toggleMasteredAccount = useCallback((code: string) => {
    setState((prev) => {
      const exists = prev.masteredAccounts.includes(code);
      return {
        ...prev,
        masteredAccounts: exists
          ? prev.masteredAccounts.filter((c) => c !== code)
          : [...prev.masteredAccounts, code],
      };
    });
  }, []);

  const logError = useCallback(
    (entry: Omit<ErrorRecord, 'id' | 'count' | 'lastFailedAt' | 'resolved'>) => {
      setState((prev) => {
        const existingIdx = prev.errors.findIndex(
          (e) => e.questionId === entry.questionId && e.sourceType === entry.sourceType
        );
        const now = new Date().toISOString();
        if (existingIdx >= 0) {
          const updated = [...prev.errors];
          const cur = updated[existingIdx];
          updated[existingIdx] = {
            ...cur,
            ...entry,
            count: cur.count + 1,
            lastFailedAt: now,
            resolved: false,
          };
          return { ...prev, errors: updated };
        }
        const newError: ErrorRecord = {
          ...entry,
          id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          count: 1,
          lastFailedAt: now,
          resolved: false,
        };
        return { ...prev, errors: [newError, ...prev.errors] };
      });
    },
    []
  );

  const updateErrorCategory = useCallback((errorId: string, category: ErrorCategory) => {
    setState((prev) => ({
      ...prev,
      errors: prev.errors.map((e) => (e.id === errorId || e.questionId === errorId ? { ...e, category } : e)),
    }));
  }, []);

  const markErrorResolved = useCallback((errorId: string, resolved = true) => {
    setState((prev) => ({
      ...prev,
      errors: prev.errors.map((e) => (e.id === errorId ? { ...e, resolved } : e)),
    }));
  }, []);

  const saveActiveExam = useCallback((session: ActiveExamSession | null) => {
    setState((prev) => ({ ...prev, activeExam: session }));
  }, []);

  const recordMockExam = useCallback((result: Omit<MockExamResult, 'id' | 'date'>): MockExamResult => {
    const fullResult: MockExamResult = {
      ...result,
      id: `exam_${Date.now()}`,
      date: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      mockExams: [fullResult, ...prev.mockExams],
      activeExam: null,
    }));
    return fullResult;
  }, []);

  const saveDocumentNote = useCallback(
    (docPath: string, note: string, priority: DocumentNote['priority']) => {
      setState((prev) => ({
        ...prev,
        documentNotes: {
          ...prev.documentNotes,
          [docPath]: {
            docPath,
            note,
            priority,
            updatedAt: new Date().toISOString(),
          },
        },
      }));
    },
    []
  );

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed !== 'object' || parsed === null) return false;
      setState((prev) => ({ ...prev, ...parsed }));
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      themeMode: prev.themeMode,
    }));
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        state,
        hydrated,
        user,
        syncStatus,
        logout,
        toggleThemeMode,
        toggleChapterCompleted,
        recordChapterQuiz,
        recordQcmAttempt,
        recordExerciseSuccess,
        recordMentalCalcResult,
        reviewFlashcard,
        toggleMasteredAccount,
        logError,
        updateErrorCategory,
        markErrorResolved,
        saveActiveExam,
        recordMockExam,
        saveDocumentNote,
        exportProgressJson,
        importProgressJson,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
