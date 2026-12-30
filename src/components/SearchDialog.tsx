import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import { chapterById, chapters, labs } from '../data';
import { partById } from '../data/parts';
import { chapterHref } from '../lib/router';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

interface SearchItem {
  key: string;
  type: 'chapter' | 'lab';
  href: string;
  badge: string;
  title: string;
  meta: string;
}

const LEVEL_LABELS: Record<number, string> = { 1: 'Warm-up', 2: 'Core', 3: 'Stretch' };

function matchesAll(haystack: string, terms: string[]): boolean {
  const lower = haystack.toLowerCase();
  return terms.every((term) => lower.includes(term));
}

function toChapterItem(chapter: (typeof chapters)[number]): SearchItem {
  const part = partById[chapter.part];
  return {
    key: `chapter:${chapter.id}`,
    type: 'chapter',
    href: chapterHref(chapter.id),
    badge: `Ch ${chapter.num}`,
    title: chapter.shortTitle ?? chapter.title,
    meta: `${part?.eyebrow ?? ''} · ${chapter.dek}`,
  };
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = query.trim().toLowerCase();
  const terms = useMemo(() => normalized.split(/\s+/).filter(Boolean), [normalized]);

  const quickItems = useMemo<SearchItem[]>(
    () =>
      ['about', 'variables', 'data-types', 'pandas-intro', 'project-intro']
        .map((id) => chapterById[id])
        .filter(Boolean)
        .map(toChapterItem),
    [],
  );

  const { chapterItems, labItems, allItems } = useMemo(() => {
    if (terms.length === 0) {
      return { chapterItems: quickItems, labItems: [] as SearchItem[], allItems: quickItems };
    }

    const matchedChapters = chapters
      .filter((chapter) => {
        const part = partById[chapter.part];
        const haystack = `${chapter.title} ${chapter.shortTitle ?? ''} ${chapter.source} ${chapter.dek} ${chapter.num} ${part?.eyebrow ?? ''} ${part?.title ?? ''}`;
        return matchesAll(haystack, terms);
      })
      .slice(0, 6)
      .map(toChapterItem);

    const matchedLabs = labs
      .filter((lab) => {
        const haystack = `${lab.id} ${lab.title} ${lab.prompt} ${lab.chapterTitle}`;
        return matchesAll(haystack, terms);
      })
      .sort((a, b) => Number(b.id.startsWith(normalized)) - Number(a.id.startsWith(normalized)) || a.id.localeCompare(b.id))
      .slice(0, 8)
      .map<SearchItem>((lab) => ({
        key: `lab:${lab.id}`,
        type: 'lab',
        href: chapterHref(lab.chapterId, lab.id),
        badge: lab.id,
        title: lab.title,
        meta: `${lab.chapterTitle} · ${LEVEL_LABELS[lab.level]}`,
      }));

    return { chapterItems: matchedChapters, labItems: matchedLabs, allItems: [...matchedChapters, ...matchedLabs] };
  }, [terms, normalized, quickItems]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const go = (href: string) => {
    window.location.hash = href;
    onClose();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (allItems.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % allItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + allItems.length) % allItems.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = allItems[Math.min(activeIndex, allItems.length - 1)];
      if (item) go(item.href);
    }
  };

  const labOffset = chapterItems.length;
  const hasResults = allItems.length > 0;

  const renderItem = (item: SearchItem, index: number) => (
    <li key={item.key}>
      <a
        href={item.href}
        className={`search-result${activeIndex === index ? ' is-active' : ''}`}
        onClick={onClose}
        onMouseEnter={() => setActiveIndex(index)}
      >
        <span className={`search-badge search-badge-${item.type}`}>{item.badge}</span>
        <span className="search-result-text">
          <span className="search-result-title">{item.title}</span>
          <span className="search-result-meta">{item.meta}</span>
        </span>
        <CornerDownLeft size={15} aria-hidden="true" className="search-result-enter" />
      </a>
    </li>
  );

  return (
    <div
      className="search-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the fieldbook">
        <div className="search-input-row">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search chapters and labs…"
            aria-label="Search chapters and labs"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="search-esc-btn" onClick={onClose} aria-label="Close search">
            Esc
          </button>
        </div>

        <div className="search-results">
          {terms.length === 0 && (
            <p className="search-hint">
              Start here, or type a topic like <button type="button" onClick={() => setQuery('merge')}>merge</button>,{' '}
              <button type="button" onClick={() => setQuery('histogram')}>histogram</button>, or{' '}
              <button type="button" onClick={() => setQuery('class')}>class</button>.
            </p>
          )}

          {terms.length > 0 && !hasResults && (
            <div className="search-empty">
              <p>No matches for “{query.trim()}”.</p>
              <span>Try a shorter topic, a chapter title, or a lab number such as 1.2.1.</span>
            </div>
          )}

          {chapterItems.length > 0 && (
            <div className="search-group">
              <p className="search-group-label">{terms.length === 0 ? 'Start here' : 'Chapters'}</p>
              <ul>{chapterItems.map((item, index) => renderItem(item, index))}</ul>
            </div>
          )}

          {labItems.length > 0 && (
            <div className="search-group">
              <p className="search-group-label">Labs</p>
              <ul>{labItems.map((item, index) => renderItem(item, labOffset + index))}</ul>
            </div>
          )}
        </div>

        <div className="search-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> move
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
