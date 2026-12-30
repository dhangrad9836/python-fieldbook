export type Tone = 'note' | 'tip' | 'warn' | 'idea';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'code'; code: string; lang?: string; caption?: string; runnable?: boolean }
  | { type: 'callout'; tone: Tone; title: string; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'quote'; text: string; by?: string };

export type Level = 1 | 2 | 3;

export interface Exercise {
  /** Original course problem number, for example "1.2.1". */
  id: string;
  title: string;
  level: Level;
  prompt: string;
  starter: string;
  hints: string[];
  solution: string;
  steps: string[];
  /** Exact stdout the reference solution prints. Compared after trimming. */
  expectedOutput?: string;
  /** Regex checks against submitted code, used when output is not deterministic. */
  checks?: string[];
  /** Python code run before the learner's code. Defaults to the chapter context. */
  context?: string;
  /** Overrides the chapter context label. */
  contextLabel?: string;
  /** Extra note shown in the lab, for environment-specific tasks. */
  note?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Chapter {
  id: string;
  /** Display number, for example "04". */
  num: string;
  part: string;
  title: string;
  shortTitle?: string;
  dek: string;
  minutes: number;
  /** Where this chapter sits in the supplied course outline. */
  source: string;
  objectives: string[];
  blocks: Block[];
  exercises?: Exercise[];
  quiz?: QuizQuestion[];
  context?: string;
  contextLabel?: string;
  kind?: 'intro' | 'setup' | 'project' | 'wrap';
}

export type ChapterDraft = Omit<Chapter, 'num'>;

export interface Part {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  blurb: string;
  tone: 'forest' | 'coral' | 'gold' | 'blue' | 'plum';
}
