import type { Part } from './types';

export const parts: Part[] = [
  {
    id: 'part-0',
    num: '00',
    eyebrow: 'Before you begin',
    title: 'Orientation',
    blurb: 'What Python is, why it matters for data work, and how to get the most from this fieldbook.',
    tone: 'forest',
  },
  {
    id: 'part-1',
    num: '01',
    eyebrow: 'Foundations',
    title: 'Python, from first principles',
    blurb: 'Variables, types, strings, collections, conditions, loops, functions, modules, and classes.',
    tone: 'coral',
  },
  {
    id: 'part-2',
    num: '02',
    eyebrow: 'Working with data',
    title: 'pandas & matplotlib',
    blurb: 'Load, inspect, clean, and summarize real tables. Then turn them into charts people understand.',
    tone: 'gold',
  },
  {
    id: 'part-3',
    num: '03',
    eyebrow: 'Going deeper',
    title: 'Advanced data workflows',
    blurb: 'Join and reshape tables, apply functions, explode lists, and build publication-quality visuals.',
    tone: 'blue',
  },
  {
    id: 'part-4',
    num: '04',
    eyebrow: 'Capstone',
    title: 'The job-market project',
    blurb: 'Answer four real questions with the job postings dataset, then package your work for GitHub.',
    tone: 'plum',
  },
];

export const partById = Object.fromEntries(parts.map((part) => [part.id, part])) as Record<string, Part>;
