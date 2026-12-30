import { ArrowRight, Menu, Search } from 'lucide-react';
import { chapterById } from '../data';
import { partById } from '../data/parts';
import { chapterHref, type Route } from '../lib/router';
import { useProgress } from '../lib/progress';

interface TopBarProps {
  route: Route;
  onMenu: () => void;
  onSearch: () => void;
  onSyllabus: () => void;
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="32" height="32">
        <rect width="32" height="32" rx="8" fill="#12382f" />
        <path d="M10 8h14v4h-9.5v4H22v4h-7.5v4H10V8Z" fill="#f7f1e5" />
        <circle cx="24.5" cy="23" r="3" fill="#d9f26f" />
      </svg>
    </span>
  );
}

export function TopBar({ route, onMenu, onSearch, onSyllabus }: TopBarProps) {
  const { labsDoneCount, labTotal, lastChapter } = useProgress();
  const currentChapter = route.name === 'chapter' ? chapterById[route.id] : undefined;
  const part = currentChapter ? partById[currentChapter.part] : undefined;
  const continueChapter = lastChapter ? chapterById[lastChapter] : undefined;
  const startHref = chapterHref(continueChapter?.id ?? 'about');
  const percent = labTotal > 0 ? (labsDoneCount / labTotal) * 100 : 0;
  const ringLength = 2 * Math.PI * 9;
  const ringOffset = ringLength * (1 - percent / 100);

  return (
    <header className="topbar">
      <div className="topbar-left">
        {currentChapter && (
          <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="Open contents">
            <Menu size={20} aria-hidden="true" />
          </button>
        )}
        <a className="brand" href="#/" aria-label="Fieldbook home">
          <BrandMark />
          <span className="brand-text">
            <span className="brand-name">Fieldbook</span>
            <span className="brand-sub">Python for Data Engineers</span>
          </span>
        </a>
        {currentChapter && part && (
          <div className="topbar-crumb" aria-label="Current chapter">
            <span className="topbar-crumb-part">{part.eyebrow}</span>
            <span className="topbar-crumb-title">{currentChapter.shortTitle ?? currentChapter.title}</span>
          </div>
        )}
      </div>

      <div className="topbar-right">
        <button type="button" className="topbar-search" onClick={onSearch} aria-label="Search the fieldbook">
          <Search size={16} aria-hidden="true" />
          <span className="topbar-search-label">Search</span>
          <kbd>⌘K</kbd>
        </button>

        {route.name === 'home' ? (
          <>
            <button type="button" className="btn btn-ghost btn-sm topbar-syllabus" onClick={onSyllabus}>
              Syllabus
            </button>
            <a className="btn btn-primary btn-sm topbar-cta" href={startHref}>
              {continueChapter ? 'Continue reading' : 'Start reading'}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </>
        ) : (
          <div className="topbar-progress" title={`${labsDoneCount} of ${labTotal} labs passed`}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="progress-ring">
              <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(20,35,31,0.12)" strokeWidth="3" />
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="#d9643a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringLength}
                strokeDashoffset={ringOffset}
                transform="rotate(-90 12 12)"
              />
            </svg>
            <span className="topbar-progress-text">
              <strong>{labsDoneCount}</strong>
              <span> / {labTotal} labs</span>
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
