import type { Chapter, ChapterDraft, Exercise } from './types';
import { frontChapters } from './front';
import { pythonPartA } from './pythonPartA';
import { pythonPartB } from './pythonPartB';
import { pandasCore } from './pandasCore';
import { advancedA } from './advancedA';
import { advancedB } from './advancedB';
import { advancedC } from './advancedC';
import { advancedVizA } from './advancedVizA';
import { advancedVizB } from './advancedVizB';
import { projectPartA } from './projectPartA';
import { projectPartB } from './projectPartB';

const drafts: ChapterDraft[] = [
  ...frontChapters,
  ...pythonPartA,
  ...pythonPartB,
  ...pandasCore,
  ...advancedA,
  ...advancedB,
  ...advancedC,
  ...advancedVizA,
  ...advancedVizB,
  ...projectPartA,
  ...projectPartB,
];

export const chapters: Chapter[] = drafts.map((chapter, index) => ({
  ...chapter,
  num: String(index).padStart(2, '0'),
}));

export interface LabRef extends Exercise {
  chapterId: string;
  chapterTitle: string;
}

export const labs: LabRef[] = chapters.flatMap((chapter) =>
  (chapter.exercises ?? []).map((exercise) => ({
    ...exercise,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
  })),
);

export const labCount = labs.length;
export const chapterCount = chapters.length;

export const chapterById: Record<string, Chapter> = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter]),
);

export function getChapterNeighbors(id: string): { prev?: Chapter; next?: Chapter } {
  const index = chapters.findIndex((chapter) => chapter.id === id);
  if (index === -1) return {};
  return {
    prev: index > 0 ? chapters[index - 1] : undefined,
    next: index < chapters.length - 1 ? chapters[index + 1] : undefined,
  };
}

export function getPartChapters(partId: string): Chapter[] {
  return chapters.filter((chapter) => chapter.part === partId);
}

export function getPartLabCount(partId: string): number {
  return getPartChapters(partId).reduce((total, chapter) => total + (chapter.exercises?.length ?? 0), 0);
}
