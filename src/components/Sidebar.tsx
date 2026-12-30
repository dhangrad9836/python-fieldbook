import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { chapterById, chapterCount, getPartChapters, getPartLabCount } from '../data';
import { parts } from '../data/parts';
import { chapterHref } from '../lib/router';
import { useProgress } from '../lib/progress';

interface SidebarProps {
  open: boolean;
  currentChapterId?: string;
  onClose: () => void;
  onSearch: () => void;
}

export function Sidebar({ open, currentChapterId, onClose, onSearch }: SidebarProps) {
  const { isChapterDone, labsDoneCount, labTotal, chaptersDoneCount, resetProgress } = useProgress();
  const sidebarRef = useRef<HTMLElement>(null);
  const [openParts, setOpenParts] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(parts.map((part) => [part.id, true])),
  );

  const activePart = currentChapterId ? chapterById[currentChapterId]?.part : undefined;

  useEffect(() => {
    if (!activePart) return;
    setOpenParts((previous) => (previous[activePart] ? previous : { ...previous, [activePart]: true }));
  }, [activePart]);

  // Keep the current chapter visible without moving the page itself.
  useEffect(() => {
    if (!currentChapterId) return;
    const timer = window.setTimeout(() => {
      const scroller = sidebarRef.current;
      const active = scroller?.querySelector<HTMLElement>('.chapter-link.is-active');
      if (!scroller || !active) return;
      const scrollerRect = scroller.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const topGuard = scrollerRect.top + 118;
      if (activeRect.top < topGuard || activeRect.bottom > scrollerRect.bottom - 24) {
        scroller.scrollTo({ top: scroller.scrollTop + (activeRect.top - scrollerRect.top) - 130, behavior: 'smooth' });
      }
    }, 140);
    return () => window.clearTimeout(timer);
  }, [currentChapterId, openParts, open]);

  const togglePart = (partId: string) => {
    setOpenParts((previous) => ({ ...previous, [partId]: !previous[partId] }));
  };

  const handleReset = () => {
    if (window.confirm('Reset all chapter and lab progress? This cannot be undone.')) {
      resetProgress();
    }
  };

  const labPercent = labTotal > 0 ? Math.round((labsDoneCount / labTotal) * 100) : 0;

  return (
    <>
      <div className={`sidebar-scrim${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside ref={sidebarRef} className={`sidebar${open ? ' is-open' : ''}`} aria-label="Book contents">
        <div className="sidebar-top">
          <div className="sidebar-title-row">
            <span className="eyebrow">Contents</span>
            <button type="button" className="icon-btn sidebar-close" onClick={onClose} aria-label="Close contents">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <button type="button" className="sidebar-search" onClick={onSearch}>
            <Search size={15} aria-hidden="true" />
            <span>Search chapters &amp; labs</span>
            <kbd>⌘K</kbd>
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Chapters">
          {parts.map((part) => {
            const partChapters = getPartChapters(part.id);
            const doneChapters = partChapters.filter(isChapterDone).length;
            const partLabs = getPartLabCount(part.id);
            const expanded = Boolean(openParts[part.id]);
            return (
              <section key={part.id} className={`sidebar-part tone-${part.tone}`}>
                <button
                  type="button"
                  className="part-toggle"
                  onClick={() => togglePart(part.id)}
                  aria-expanded={expanded}
                  aria-controls={`part-list-${part.id}`}
                >
                  <span className="part-num">{part.num}</span>
                  <span className="part-toggle-text">
                    <span className="part-eyebrow">{part.eyebrow}</span>
                    <span className="part-name">{part.title}</span>
                  </span>
                  <span className="part-side">
                    <span className="part-count">
                      {doneChapters}/{partChapters.length}
                    </span>
                    <ChevronDown size={15} aria-hidden="true" className={expanded ? 'rotated' : ''} />
                  </span>
                </button>
                {expanded && (
                  <ul className="chapter-list" id={`part-list-${part.id}`}>
                    {partChapters.map((chapter) => {
                      const active = chapter.id === currentChapterId;
                      const done = isChapterDone(chapter);
                      return (
                        <li key={chapter.id}>
                          <a
                            href={chapterHref(chapter.id)}
                            className={`chapter-link${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                            aria-current={active ? 'page' : undefined}
                            onClick={onClose}
                          >
                            <span className="chapter-link-num">{chapter.num}</span>
                            <span className="chapter-link-title">{chapter.shortTitle ?? chapter.title}</span>
                            {done && <Check size={14} strokeWidth={3} className="chapter-link-check" aria-label="Completed" />}
                          </a>
                        </li>
                      );
                    })}
                    {partLabs > 0 && (
                      <li className="chapter-list-note">{partLabs} guided labs in this part</li>
                    )}
                  </ul>
                )}
              </section>
            );
          })}
        </nav>

        <div className="sidebar-progress">
          <div className="sidebar-progress-head">
            <span className="eyebrow">Your progress</span>
            <span className="sidebar-progress-pct">{labPercent}%</span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={labTotal} aria-valuenow={labsDoneCount} aria-label="Labs passed">
            <span style={{ width: `${labPercent}%` }} />
          </div>
          <p className="sidebar-progress-copy">
            <strong>{labsDoneCount}</strong> of {labTotal} labs · <strong>{chaptersDoneCount}</strong> of {chapterCount} chapters
          </p>
          {(labsDoneCount > 0 || chaptersDoneCount > 0) && (
            <button type="button" className="text-btn sidebar-reset" onClick={handleReset}>
              <RotateCcw size={13} aria-hidden="true" /> Reset progress
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
