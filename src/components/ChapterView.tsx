import { useEffect } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  Info,
  Lightbulb,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import type { Block, Chapter, Tone } from '../data/types';
import { chapterCount, getChapterNeighbors } from '../data';
import { partById } from '../data/parts';
import { chapterHref } from '../lib/router';
import { useProgress } from '../lib/progress';
import { CodeBlock } from './CodeBlock';
import { RunnableCode } from './RunnableCode';
import { RichText } from './RichText';
import { ExerciseLab } from './ExerciseLab';
import { Quiz } from './Quiz';

const CALLOUT_ICONS: Record<Tone, typeof Info> = {
  note: Info,
  tip: Lightbulb,
  warn: TriangleAlert,
  idea: Sparkles,
};

function renderBlock(block: Block, index: number, chapter: Chapter) {
  switch (block.type) {
    case 'p':
      return (
        <p key={index}>
          <RichText text={block.text} />
        </p>
      );
    case 'h':
      return (
        <h2 key={index} className="prose-h">
          <RichText text={block.text} />
        </h2>
      );
    case 'code':
      if (block.runnable) {
        return (
          <RunnableCode
            key={index}
            code={block.code}
            lang={block.lang}
            caption={block.caption}
            context={chapter.context}
          />
        );
      }
      return <CodeBlock key={index} code={block.code} lang={block.lang} caption={block.caption} />;
    case 'callout': {
      const Icon = CALLOUT_ICONS[block.tone];
      return (
        <aside key={index} className={`callout callout-${block.tone}`}>
          <span className="callout-icon" aria-hidden="true">
            <Icon size={18} />
          </span>
          <div>
            <p className="callout-title">{block.title}</p>
            <p className="callout-text">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag key={index} className={`prose-list ${block.ordered ? 'is-ordered' : ''}`}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              <RichText text={item} />
            </li>
          ))}
        </ListTag>
      );
    }
    case 'table':
      return (
        <div key={index} className="table-wrap">
          <table className="prose-table">
            {block.caption && <caption>{block.caption}</caption>}
            <thead>
              <tr>
                {block.headers.map((header, headerIndex) => (
                  <th key={headerIndex} scope="col">
                    <RichText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'quote':
      return (
        <blockquote key={index} className="prose-quote">
          <p>“{block.text}”</p>
          {block.by && <cite>{block.by}</cite>}
        </blockquote>
      );
    default:
      return null;
  }
}

interface ChapterViewProps {
  chapter: Chapter;
  labId?: string;
}

export function ChapterView({ chapter, labId }: ChapterViewProps) {
  const part = partById[chapter.part];
  const labs = chapter.exercises ?? [];
  const neighbors = getChapterNeighbors(chapter.id);
  const { isChapterDone, isChapterManualDone, toggleChapter, setLastChapter, isLabDone, chapterTotal } = useProgress();

  const allLabsDone = labs.length > 0 && labs.every((lab) => isLabDone(lab.id));
  const manualDone = isChapterManualDone(chapter.id);
  const complete = isChapterDone(chapter);
  const tone = part?.tone ?? 'forest';

  useEffect(() => {
    setLastChapter(chapter.id);
  }, [chapter.id, setLastChapter]);

  useEffect(() => {
    if (!labId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`lab-${labId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [labId, chapter.id]);

  const tocItems = [
    { id: 'lesson', label: 'Lesson' },
    ...(chapter.quiz?.length ? [{ id: 'quiz', label: 'Vocabulary quiz' }] : []),
    ...(labs.length ? [{ id: 'practice', label: `Practice labs (${labs.length})` }] : []),
    { id: 'finish', label: 'Finish chapter' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const kindLabel =
    chapter.kind === 'project' ? 'Capstone project' : chapter.kind === 'setup' ? 'Setup guide' : chapter.kind === 'wrap' ? 'Wrap-up' : null;

  return (
    <div className={`chapter-layout tone-${tone}`}>
      <article className="chapter-main">
        <header className={`chapter-head${chapter.kind === 'project' ? ' is-project' : ''}`}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span>{part?.eyebrow}</span>
            <span aria-hidden="true">/</span>
            <span>Chapter {chapter.num}</span>
          </nav>

          <div className="chapter-title-row">
            <h1>{chapter.title}</h1>
            {kindLabel && <span className="kind-pill">{kindLabel}</span>}
          </div>

          <p className="chapter-dek">{chapter.dek}</p>

          <div className="chapter-meta">
            <span>
              <Clock size={15} aria-hidden="true" /> {chapter.minutes} min read
            </span>
            {labs.length > 0 && (
              <span>
                <FlaskConical size={15} aria-hidden="true" /> {labs.length} guided {labs.length === 1 ? 'lab' : 'labs'}
              </span>
            )}
            <span>
              <BookOpen size={15} aria-hidden="true" /> {chapter.source}
            </span>
          </div>
        </header>

        <section className="objectives" aria-labelledby="objectives-title">
          <h2 id="objectives-title">In this chapter</h2>
          <ul>
            {chapter.objectives.map((objective, index) => (
              <li key={index}>
                <span className="objective-check" aria-hidden="true">
                  <Check size={13} strokeWidth={3} />
                </span>
                <RichText text={objective} />
              </li>
            ))}
          </ul>
        </section>

        <section className="prose" id="lesson">
          {chapter.blocks.map((block, index) => renderBlock(block, index, chapter))}
        </section>

        {chapter.quiz?.length ? <Quiz questions={chapter.quiz} /> : null}

        {labs.length > 0 && (
          <section className="practice-section" id="practice">
            <div className="section-heading-row">
              <div>
                <span className="eyebrow">Practice</span>
                <h2>
                  Labs <span className="heading-count">{labs.length}</span>
                </h2>
              </div>
              <p>
                Write your attempt, press <strong>Run code</strong>, then <strong>Check answer</strong>. Code runs in your
                browser, and progress saves on this device.
              </p>
            </div>

            <div className="labs-list">
              {labs.map((exercise) => (
                <ExerciseLab
                  key={exercise.id}
                  exercise={exercise}
                  chapterContext={chapter.context}
                  chapterContextLabel={chapter.contextLabel}
                />
              ))}
            </div>
          </section>
        )}

        <section id="finish" className={`finish-card${complete ? ' is-complete' : ''}`}>
          <span className="finish-icon" aria-hidden="true">
            {complete ? <CheckCircle2 size={24} /> : <BookOpen size={24} />}
          </span>
          <div className="finish-copy">
            {allLabsDone ? (
              <>
                <h2>All labs passed</h2>
                <p>This chapter is complete. Every lab check passed, which is the best proof that the ideas stuck.</p>
              </>
            ) : complete ? (
              <>
                <h2>Chapter marked as read</h2>
                <p>Nice work. Undo this if you want to come back and revisit it later.</p>
              </>
            ) : (
              <>
                <h2>Finished this chapter?</h2>
                <p>
                  {labs.length > 0
                    ? 'Mark it as read when the ideas feel clear, or pass every lab to complete it automatically.'
                    : 'Mark it as read to track your way through the book.'}
                </p>
              </>
            )}
          </div>
          {!allLabsDone && (
            <button type="button" className={`btn btn-sm ${complete ? 'btn-secondary' : 'btn-primary'}`} onClick={() => toggleChapter(chapter.id)}>
              {complete ? 'Undo completion' : 'Mark as read'}
            </button>
          )}
        </section>

        <nav className="chapter-nav" aria-label="Chapter navigation">
          {neighbors.prev ? (
            <a className="chapter-nav-card prev" href={chapterHref(neighbors.prev.id)}>
              <span className="chapter-nav-label">
                <ChevronLeft size={15} aria-hidden="true" /> Previous
              </span>
              <span className="chapter-nav-title">{neighbors.prev.shortTitle ?? neighbors.prev.title}</span>
            </a>
          ) : (
            <span />
          )}
          {neighbors.next ? (
            <a className="chapter-nav-card next" href={chapterHref(neighbors.next.id)}>
              <span className="chapter-nav-label">
                Next <ChevronRight size={15} aria-hidden="true" />
              </span>
              <span className="chapter-nav-title">{neighbors.next.shortTitle ?? neighbors.next.title}</span>
            </a>
          ) : (
            <a className="chapter-nav-card next" href="#/">
              <span className="chapter-nav-label">
                Back to the beginning <ArrowRight size={15} aria-hidden="true" />
              </span>
              <span className="chapter-nav-title">Return to the fieldbook home</span>
            </a>
          )}
        </nav>
      </article>

      <aside className="chapter-rail" aria-label="On this page">
        <div className="rail-inner">
          <div className="rail-card">
            <span className="eyebrow">On this page</span>
            <ul className="toc-list">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => scrollTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rail-card rail-source">
            <span className="eyebrow">Course outline</span>
            <p>{chapter.source}</p>
            <span className="rail-mini">
              Chapter {chapter.num} of {String(chapterCount).padStart(2, '0')} · {part?.title}
            </span>
          </div>
          <div className="rail-help">
            <p>
              <strong>Stuck?</strong> Open one hint, run the code, and read the last line of the error.
            </p>
            <p>
              <strong>Done?</strong> Compare your code with the walkthrough, then mark the chapter complete.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
