import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createInitialUserState,
  recordSkillAttempt,
  recordTopicAssessmentScore,
  skillKey,
} from '../engine/adaptiveEngine';
import type {
  AdaptiveThresholds,
  AttemptRecord,
  ChapterStatus,
  MCQQuestion,
  ProgressionEvent,
  SkillType,
  TestResultRecord,
  TopicId,
  UserState,
} from '../types/syllabus';

const STORAGE_KEY = 'pymaster_cse_ai_state_v1';

interface AppContextValue {
  state: UserState;
  latestProgression: ProgressionEvent | null;
  dismissProgression: () => void;
  toggleTheme: () => void;
  updateChapterStatus: (chapterId: number, status: ChapterStatus, progressPercent?: number) => void;
  markChapterNotesRead: (chapterId: number, kind: 'notes' | 'shortNotes') => void;
  addChapterTime: (chapterId: number, seconds: number) => void;
  logAttempt: (params: {
    questionId: string;
    chapterId: number;
    topicId: TopicId;
    skill: SkillType;
    difficulty: AttemptRecord['difficulty'];
    correct: boolean;
    hintsUsed?: number;
    timeSeconds?: number;
  }) => void;
  recordTestResult: (record: Omit<TestResultRecord, 'id' | 'timestamp'>, topicAccuracies?: { topicId: TopicId; accuracy: number }[]) => void;
  setFlashcardStatus: (cardId: string, status: 'known' | 'difficult') => void;
  addCustomMcq: (mcq: Omit<MCQQuestion, 'id' | 'isCustom'>) => void;
  updateThresholds: (thresholds: AdaptiveThresholds) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialUserState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const initial = createInitialUserState();
    const today = new Date().toISOString().slice(0, 10);
    let streakDays = parsed.streakDays ?? 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) streakDays += 1;
      else if (diffDays > 1) streakDays = 1;
    }

    return {
      ...initial,
      ...parsed,
      chapters: { ...initial.chapters, ...(parsed.chapters ?? {}) },
      topicSkillStates: { ...initial.topicSkillStates, ...(parsed.topicSkillStates ?? {}) },
      thresholds: { ...initial.thresholds, ...(parsed.thresholds ?? {}) },
      streakDays,
      lastActiveDate: today,
    };
  } catch {
    return createInitialUserState();
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserState>(loadState);
  const [latestProgression, setLatestProgression] = useState<ProgressionEvent | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const dismissProgression = () => setLatestProgression(null);

  const updateChapterStatus = (
    chapterId: number,
    status: ChapterStatus,
    progressPercent?: number
  ) => {
    setState((prev) => {
      const ch = prev.chapters[chapterId];
      if (!ch) return prev;
      let nextPct = progressPercent ?? ch.progressPercent;
      if (progressPercent === undefined) {
        if (status === 'Not started') nextPct = 0;
        else if (status === 'Mastered') nextPct = 100;
        else if (status === 'Revision completed') nextPct = Math.max(ch.progressPercent, 90);
      }
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            status,
            progressPercent: Math.max(0, Math.min(100, nextPct)),
            lastStudiedAt: Date.now(),
          },
        },
      };
    });
  };

  const markChapterNotesRead = (chapterId: number, kind: 'notes' | 'shortNotes') => {
    setState((prev) => {
      const ch = prev.chapters[chapterId];
      if (!ch) return prev;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            notesRead: kind === 'notes' ? true : ch.notesRead,
            shortNotesRead: kind === 'shortNotes' ? true : ch.shortNotesRead,
            progressPercent: Math.min(100, Math.max(ch.progressPercent, kind === 'notes' ? 35 : 50)),
            status: ch.status === 'Not started' ? 'Learning' : ch.status,
            lastStudiedAt: Date.now(),
          },
        },
      };
    });
  };

  const addChapterTime = (chapterId: number, seconds: number) => {
    setState((prev) => {
      const ch = prev.chapters[chapterId];
      if (!ch) return prev;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            timeSpentSeconds: ch.timeSpentSeconds + seconds,
            lastStudiedAt: Date.now(),
          },
        },
      };
    });
  };

  const logAttempt: AppContextValue['logAttempt'] = ({
    questionId,
    chapterId,
    topicId,
    skill,
    difficulty,
    correct,
    hintsUsed = 0,
    timeSeconds = 0,
  }) => {
    const attempt: AttemptRecord = {
      id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      questionId,
      chapterId,
      topicId,
      skill,
      difficulty,
      correct,
      hintsUsed,
      timeSeconds,
      timestamp: Date.now(),
    };

    let emittedEvent: ProgressionEvent | null = null;

    setState((prev) => {
      const key = skillKey(topicId, skill);
      const { updatedSkillState, progressionEvent } = recordSkillAttempt(
        prev.topicSkillStates[key],
        attempt,
        prev.thresholds
      );
      if (progressionEvent) {
        emittedEvent = progressionEvent;
      }

      const wrongSet = new Set(prev.wrongQuestionIds);
      if (!correct) {
        wrongSet.add(questionId);
      } else {
        wrongSet.delete(questionId);
      }

      const solvedCodingIds =
        skill === 'coding' && correct && !prev.solvedCodingIds.includes(questionId)
          ? [...prev.solvedCodingIds, questionId]
          : prev.solvedCodingIds;
      const solvedDebugIds =
        skill === 'debugging' && correct && !prev.solvedDebugIds.includes(questionId)
          ? [...prev.solvedDebugIds, questionId]
          : prev.solvedDebugIds;
      const solvedLogicIds =
        skill === 'logic' && correct && !prev.solvedLogicIds.includes(questionId)
          ? [...prev.solvedLogicIds, questionId]
          : prev.solvedLogicIds;
      const solvedOutputIds =
        skill === 'output' && correct && !prev.solvedOutputIds.includes(questionId)
          ? [...prev.solvedOutputIds, questionId]
          : prev.solvedOutputIds;
      const solvedDescriptiveIds =
        skill === 'descriptive' && correct && !prev.solvedDescriptiveIds.includes(questionId)
          ? [...prev.solvedDescriptiveIds, questionId]
          : prev.solvedDescriptiveIds;

      const ch = prev.chapters[chapterId];
      const nextChapters = ch
        ? {
            ...prev.chapters,
            [chapterId]: {
              ...ch,
              status: ch.status === 'Not started' ? ('Practising' as const) : ch.status,
              progressPercent: correct
                ? Math.min(100, Math.max(ch.progressPercent, Math.round(ch.progressPercent + 0.5)))
                : ch.progressPercent,
              timeSpentSeconds: ch.timeSpentSeconds + timeSeconds,
              lastStudiedAt: Date.now(),
            },
          }
        : prev.chapters;

      return {
        ...prev,
        chapters: nextChapters,
        topicSkillStates: {
          ...prev.topicSkillStates,
          [key]: updatedSkillState,
        },
        wrongQuestionIds: Array.from(wrongSet),
        solvedCodingIds,
        solvedDebugIds,
        solvedLogicIds,
        solvedOutputIds,
        solvedDescriptiveIds,
        progressionHistory: progressionEvent
          ? [progressionEvent, ...prev.progressionHistory].slice(0, 50)
          : prev.progressionHistory,
      };
    });

    if (emittedEvent) {
      setLatestProgression(emittedEvent);
    }
  };

  const recordTestResult: AppContextValue['recordTestResult'] = (record, topicAccuracies = []) => {
    let emittedEvent: ProgressionEvent | null = null;
    setState((prev) => {
      const nextTopicSkills = { ...prev.topicSkillStates };
      const newEvents: ProgressionEvent[] = [];

      for (const item of topicAccuracies) {
        const key = skillKey(item.topicId, 'mcq');
        const res = recordTopicAssessmentScore(
          nextTopicSkills[key],
          item.topicId,
          'mcq',
          item.accuracy,
          prev.thresholds
        );
        nextTopicSkills[key] = res.updatedSkillState;
        if (res.progressionEvent) {
          newEvents.push(res.progressionEvent);
          emittedEvent = res.progressionEvent;
        }
      }

      const fullRecord: TestResultRecord = {
        ...record,
        id: `test_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        timestamp: Date.now(),
      };

      return {
        ...prev,
        topicSkillStates: nextTopicSkills,
        testHistory: [fullRecord, ...prev.testHistory].slice(0, 50),
        progressionHistory: [...newEvents, ...prev.progressionHistory].slice(0, 50),
      };
    });

    if (emittedEvent) {
      setLatestProgression(emittedEvent);
    }
  };

  const setFlashcardStatus = (cardId: string, status: 'known' | 'difficult') => {
    setState((prev) => ({
      ...prev,
      flashcardStatus: {
        ...prev.flashcardStatus,
        [cardId]: status,
      },
    }));
  };

  const addCustomMcq = (mcq: Omit<MCQQuestion, 'id' | 'isCustom'>) => {
    const newMcq: MCQQuestion = {
      ...mcq,
      id: `custom_mcq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customMcqs: [newMcq, ...prev.customMcqs],
    }));
  };

  const updateThresholds = (thresholds: AdaptiveThresholds) => {
    setState((prev) => ({
      ...prev,
      thresholds,
    }));
  };

  const exportProgressJson = () => JSON.stringify(state, null, 2);

  const importProgressJson = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as UserState;
      if (!parsed || typeof parsed !== 'object' || !parsed.chapters) return false;
      setState(parsed);
      return true;
    } catch {
      return false;
    }
  };

  const resetAllProgress = () => {
    const fresh = createInitialUserState();
    setState(fresh);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        latestProgression,
        dismissProgression,
        toggleTheme,
        updateChapterStatus,
        markChapterNotesRead,
        addChapterTime,
        logAttempt,
        recordTestResult,
        setFlashcardStatus,
        addCustomMcq,
        updateThresholds,
        exportProgressJson,
        importProgressJson,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
