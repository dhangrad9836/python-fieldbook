import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { chapters, labs } from '../data';
import type { Chapter } from '../data/types';

const STORAGE_KEY = 'fieldbook.progress.v1';

interface ProgressData {
  completed: Record<string, true>;
  lastChapter?: string;
}

interface ProgressContextValue {
  completed: Record<string, true>;
  lastChapter?: string;
  labsDoneCount: number;
  chaptersDoneCount: number;
  labTotal: number;
  chapterTotal: number;
  isLabDone: (labId: string) => boolean;
  isChapterManualDone: (chapterId: string) => boolean;
  isChapterDone: (chapter: Chapter) => boolean;
  markLabDone: (labId: string) => void;
  toggleChapter: (chapterId: string) => void;
  setLastChapter: (chapterId: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return { completed: {} };
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    return {
      completed: parsed && typeof parsed.completed === 'object' && parsed.completed ? parsed.completed : {},
      lastChapter: typeof parsed?.lastChapter === 'string' ? parsed.lastChapter : undefined,
    };
  } catch {
    return { completed: {} };
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ProgressData>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // The app still works if storage is full or blocked.
    }
  }, [data]);

  const isLabDone = useCallback((labId: string) => Boolean(data.completed[`lab:${labId}`]), [data.completed]);
  const isChapterManualDone = useCallback(
    (chapterId: string) => Boolean(data.completed[`chapter:${chapterId}`]),
    [data.completed],
  );

  const isChapterDone = useCallback(
    (chapter: Chapter) => {
      if (data.completed[`chapter:${chapter.id}`]) return true;
      const exerciseIds = chapter.exercises?.map((exercise) => exercise.id) ?? [];
      return exerciseIds.length > 0 && exerciseIds.every((id) => Boolean(data.completed[`lab:${id}`]));
    },
    [data.completed],
  );

  const markLabDone = useCallback((labId: string) => {
    setData((previous) => {
      const key = `lab:${labId}`;
      if (previous.completed[key]) return previous;
      return { ...previous, completed: { ...previous.completed, [key]: true } };
    });
  }, []);

  const toggleChapter = useCallback((chapterId: string) => {
    setData((previous) => {
      const key = `chapter:${chapterId}`;
      const completed = { ...previous.completed };
      if (completed[key]) {
        delete completed[key];
      } else {
        completed[key] = true;
      }
      return { ...previous, completed };
    });
  }, []);

  const setLastChapter = useCallback((chapterId: string) => {
    setData((previous) =>
      previous.lastChapter === chapterId ? previous : { ...previous, lastChapter: chapterId },
    );
  }, []);

  const resetProgress = useCallback(() => {
    setData({ completed: {} });
  }, []);

  const value = useMemo<ProgressContextValue>(() => {
    const labsDoneCount = labs.filter((lab) => Boolean(data.completed[`lab:${lab.id}`])).length;
    const chaptersDoneCount = chapters.filter((chapter) => {
      if (data.completed[`chapter:${chapter.id}`]) return true;
      const ids = chapter.exercises?.map((exercise) => exercise.id) ?? [];
      return ids.length > 0 && ids.every((id) => Boolean(data.completed[`lab:${id}`]));
    }).length;

    return {
      completed: data.completed,
      lastChapter: data.lastChapter,
      labsDoneCount,
      chaptersDoneCount,
      labTotal: labs.length,
      chapterTotal: chapters.length,
      isLabDone,
      isChapterManualDone,
      isChapterDone,
      markLabDone,
      toggleChapter,
      setLastChapter,
      resetProgress,
    };
  }, [data, isLabDone, isChapterManualDone, isChapterDone, markLabDone, toggleChapter, setLastChapter, resetProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used inside ProgressProvider');
  return context;
}
