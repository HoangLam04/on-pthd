import { useCallback, useEffect, useState } from 'react';
import { ALL_FLASHCARDS, DEFAULT_STUDY_PLAN, QUESTIONS } from '../data';
import type {
  FlashcardProgress,
  LeitnerBox,
  PersistedState,
  QuestionStatus,
  SelfTestRating,
  ThemeMode,
} from '../types';

const STORAGE_KEY = 'ptdh-exam-prep-v1';

export const QUESTION_STATUS_META: Record<
  QuestionStatus,
  {
    label: string;
    shortLabel: string;
    tone: 'neutral' | 'accent' | 'warn' | 'good';
  }
> = {
  not_started: {
    label: 'Chưa học',
    shortLabel: 'Chưa học',
    tone: 'neutral',
  },
  learning: {
    label: 'Đang học',
    shortLabel: 'Đang học',
    tone: 'accent',
  },
  review_needed: {
    label: 'Đã học, cần ôn lại',
    shortLabel: 'Cần ôn lại',
    tone: 'warn',
  },
  mastered: {
    label: 'Đã thuộc',
    shortLabel: 'Đã thuộc',
    tone: 'good',
  },
};

export function createInitialState(theme: ThemeMode = 'light'): PersistedState {
  const questionStatuses: Record<number, QuestionStatus> = {};
  for (const q of QUESTIONS) {
    questionStatuses[q.id] = q.defaultStatus;
  }

  const flashcardProgress: Record<string, FlashcardProgress> = {};
  for (const fc of ALL_FLASHCARDS) {
    flashcardProgress[fc.id] = {
      box: 1,
      reviews: 0,
    };
  }

  return {
    theme,
    questionStatuses,
    studyPlan: DEFAULT_STUDY_PLAN.map((d) => ({ ...d })),
    flashcardProgress,
    selfTests: {},
  };
}

function loadState(): PersistedState {
  const fallback = createInitialState('light');
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;

    const theme: ThemeMode = parsed.theme === 'dark' ? 'dark' : 'light';

    const questionStatuses: Record<number, QuestionStatus> = {
      ...fallback.questionStatuses,
    };
    if (parsed.questionStatuses) {
      for (const q of QUESTIONS) {
        const val = parsed.questionStatuses[q.id];
        if (
          val === 'not_started' ||
          val === 'learning' ||
          val === 'review_needed' ||
          val === 'mastered'
        ) {
          questionStatuses[q.id] = val;
        }
      }
    }

    const studyPlan =
      Array.isArray(parsed.studyPlan) && parsed.studyPlan.length > 0
        ? parsed.studyPlan.map((item, idx) => ({
            id: typeof item.id === 'string' ? item.id : `day-${idx + 1}`,
            dateIso:
              typeof item.dateIso === 'string'
                ? item.dateIso
                : DEFAULT_STUDY_PLAN[idx]?.dateIso ?? '2026-12-03',
            dayLabel:
              typeof item.dayLabel === 'string'
                ? item.dayLabel
                : DEFAULT_STUDY_PLAN[idx]?.dayLabel ?? `Ngày ${idx + 1}`,
            task:
              typeof item.task === 'string'
                ? item.task
                : DEFAULT_STUDY_PLAN[idx]?.task ?? '',
            completed: Boolean(item.completed),
          }))
        : fallback.studyPlan;

    const flashcardProgress: Record<string, FlashcardProgress> = {
      ...fallback.flashcardProgress,
    };
    if (parsed.flashcardProgress) {
      for (const fc of ALL_FLASHCARDS) {
        const rec = parsed.flashcardProgress[fc.id];
        if (rec && (rec.box === 1 || rec.box === 2 || rec.box === 3)) {
          flashcardProgress[fc.id] = {
            box: rec.box,
            lastRating: rec.lastRating,
            reviews: typeof rec.reviews === 'number' ? rec.reviews : 0,
          };
        }
      }
    }

    const selfTests =
      parsed.selfTests && typeof parsed.selfTests === 'object'
        ? parsed.selfTests
        : {};

    return {
      theme,
      questionStatuses,
      studyPlan,
      flashcardProgress,
      selfTests,
    };
  } catch {
    return fallback;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<PersistedState>(() => loadState());

  // Sync theme to documentElement (never follow OS automatically)
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setQuestionStatus = useCallback(
    (questionId: number, status: QuestionStatus) => {
      setState((prev) => ({
        ...prev,
        questionStatuses: {
          ...prev.questionStatuses,
          [questionId]: status,
        },
      }));
    },
    [],
  );

  const toggleStudyDay = useCallback((dayId: string) => {
    setState((prev) => ({
      ...prev,
      studyPlan: prev.studyPlan.map((d) =>
        d.id === dayId ? { ...d, completed: !d.completed } : d,
      ),
    }));
  }, []);

  const updateStudyDayTask = useCallback((dayId: string, task: string) => {
    setState((prev) => ({
      ...prev,
      studyPlan: prev.studyPlan.map((d) =>
        d.id === dayId ? { ...d, task } : d,
      ),
    }));
  }, []);

  const rateFlashcard = useCallback(
    (cardId: string, rating: 'forgot' | 'unsure' | 'remembered') => {
      setState((prev) => {
        const current = prev.flashcardProgress[cardId] ?? {
          box: 1 as LeitnerBox,
          reviews: 0,
        };
        let nextBox: LeitnerBox = current.box;
        if (rating === 'forgot') {
          nextBox = 1;
        } else if (rating === 'unsure') {
          nextBox = current.box === 3 ? 2 : 1;
        } else {
          nextBox = current.box === 1 ? 2 : 3;
        }
        return {
          ...prev,
          flashcardProgress: {
            ...prev.flashcardProgress,
            [cardId]: {
              box: nextBox,
              lastRating: rating,
              reviews: current.reviews + 1,
            },
          },
        };
      });
    },
    [],
  );

  const saveSelfTestDraft = useCallback((questionId: number, draft: string) => {
    setState((prev) => ({
      ...prev,
      selfTests: {
        ...prev.selfTests,
        [questionId]: {
          ...prev.selfTests[questionId],
          draft,
        },
      },
    }));
  }, []);

  const gradeSelfTest = useCallback(
    (questionId: number, rating: SelfTestRating) => {
      const mappedStatus: QuestionStatus =
        rating === 'good'
          ? 'mastered'
          : rating === 'okay'
            ? 'review_needed'
            : 'learning';

      setState((prev) => ({
        ...prev,
        questionStatuses: {
          ...prev.questionStatuses,
          [questionId]: mappedStatus,
        },
        selfTests: {
          ...prev.selfTests,
          [questionId]: {
            draft: prev.selfTests[questionId]?.draft ?? '',
            lastRating: rating,
            updatedAt: new Date().toISOString(),
          },
        },
      }));
    },
    [],
  );

  const resetAllProgress = useCallback(() => {
    setState((prev) => createInitialState(prev.theme));
  }, []);

  return {
    state,
    toggleTheme,
    setQuestionStatus,
    toggleStudyDay,
    updateStudyDayTask,
    rateFlashcard,
    saveSelfTestDraft,
    gradeSelfTest,
    resetAllProgress,
  };
}
