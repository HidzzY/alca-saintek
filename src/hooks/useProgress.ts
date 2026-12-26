import { useCallback, useEffect, useState } from 'react';
import { SubjectId, UserProgress } from '../types';

const STORAGE_KEY = 'alca-saintek-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  bookmarkedChapters: [],
  lastOpenedChapterId: null,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  streakDays: 0,
  lastStudyDate: null,
  bestScores: {},
};

function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayStr(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      bookmarkedChapters: Array.isArray(parsed.bookmarkedChapters) ? parsed.bookmarkedChapters : [],
      lastOpenedChapterId:
        typeof parsed.lastOpenedChapterId === 'string' ? parsed.lastOpenedChapterId : null,
      totalQuestionsAnswered:
        typeof parsed.totalQuestionsAnswered === 'number' ? parsed.totalQuestionsAnswered : 0,
      totalCorrectAnswers:
        typeof parsed.totalCorrectAnswers === 'number' ? parsed.totalCorrectAnswers : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function computeNextStreak(prev: UserProgress): { streakDays: number; lastStudyDate: string } {
  const today = getTodayStr();
  if (prev.lastStudyDate === today) {
    return { streakDays: Math.max(1, prev.streakDays), lastStudyDate: today };
  }
  if (prev.lastStudyDate === getYesterdayStr()) {
    return { streakDays: prev.streakDays + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  // If lastStudyDate is older than yesterday, active streak displayed is 0
  const today = getTodayStr();
  const yesterday = getYesterdayStr();
  const activeStreak =
    progress.lastStudyDate === today || progress.lastStudyDate === yesterday
      ? progress.streakDays
      : 0;

  const markChapterOpened = useCallback((chapterId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastOpenedChapterId: chapterId,
      ...computeNextStreak(prev),
    }));
  }, []);

  const toggleCompleted = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      const completedChapters = exists
        ? prev.completedChapters.filter((id) => id !== chapterId)
        : [...prev.completedChapters, chapterId];
      return {
        ...prev,
        completedChapters,
        ...(exists ? {} : computeNextStreak(prev)),
      };
    });
  }, []);

  const toggleBookmark = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedChapters.includes(chapterId);
      const bookmarkedChapters = exists
        ? prev.bookmarkedChapters.filter((id) => id !== chapterId)
        : [...prev.bookmarkedChapters, chapterId];
      return {
        ...prev,
        bookmarkedChapters,
      };
    });
  }, []);

  const recordQuestionAnswer = useCallback((isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
      totalCorrectAnswers: prev.totalCorrectAnswers + (isCorrect ? 1 : 0),
      ...computeNextStreak(prev),
    }));
  }, []);

  const recordExamResult = useCallback(
    (subjectId: SubjectId, correct: number, total: number) => {
      const score = total > 0 ? Math.round((correct / total) * 100) : 0;
      const date = getTodayStr();
      setProgress((prev) => {
        const currentBest = prev.bestScores[subjectId];
        const isBetter = !currentBest || score >= currentBest.score;
        return {
          ...prev,
          totalQuestionsAnswered: prev.totalQuestionsAnswered + total,
          totalCorrectAnswers: prev.totalCorrectAnswers + correct,
          ...computeNextStreak(prev),
          bestScores: isBetter
            ? {
                ...prev.bestScores,
                [subjectId]: { score, correct, total, date },
              }
            : prev.bestScores,
        };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    progress,
    activeStreak,
    markChapterOpened,
    toggleCompleted,
    toggleBookmark,
    recordQuestionAnswer,
    recordExamResult,
    resetProgress,
  };
}
