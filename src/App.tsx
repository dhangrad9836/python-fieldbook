import { useCallback, useEffect, useState } from 'react';
import { chapterById } from './data';
import { useRoute } from './lib/router';
import { ProgressProvider } from './lib/progress';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { SearchDialog } from './components/SearchDialog';
import { Home } from './components/Home';
import { ChapterView } from './components/ChapterView';
import { Footer } from './components/Footer';

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function Shell() {
  const route = useRoute();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  const routeKey = route.name === 'chapter' ? `chapter:${route.id}` : 'home';
  const activeChapter = route.name === 'chapter' ? chapterById[route.id] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setSidebarOpen(false);
  }, [routeKey]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }
      if (event.key === '/' && !isTypingTarget(event.target) && !searchOpen) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    if (route.name !== 'chapter') {
      setScrollPercent(0);
      return;
    }
    const onScroll = () => {
      const element = document.documentElement;
      const max = element.scrollHeight - window.innerHeight;
      setScrollPercent(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route.name, routeKey]);

  const scrollToSyllabus = useCallback(() => {
    if (route.name !== 'home') {
      window.location.hash = '#/';
      window.setTimeout(() => {
        document.getElementById('syllabus')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return;
    }
    document.getElementById('syllabus')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [route.name]);

  return (
    <div className={`app${route.name === 'chapter' ? ' is-reading' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <TopBar
        route={route}
        onMenu={() => setSidebarOpen(true)}
        onSearch={() => setSearchOpen(true)}
        onSyllabus={scrollToSyllabus}
      />

      {route.name === 'chapter' && (
        <>
          <div className="reading-progress" aria-hidden="true">
            <span style={{ width: `${scrollPercent}%` }} />
          </div>
          <Sidebar
            open={sidebarOpen}
            currentChapterId={route.id}
            onClose={() => setSidebarOpen(false)}
            onSearch={() => {
              setSidebarOpen(false);
              setSearchOpen(true);
            }}
          />
        </>
      )}

      {route.name === 'home' ? (
        <Home />
      ) : (
        <div className="reading-wrap">
          {activeChapter ? (
            <main id="main-content">
              <ChapterView chapter={activeChapter} labId={route.lab} />
            </main>
          ) : (
            <main id="main-content" className="not-found">
              <div className="not-found-card">
                <span className="eyebrow">404 · Chapter not found</span>
                <h1>That page is not in this fieldbook.</h1>
                <p>
                  The chapter may have moved, or the link has a typo. Head back home and pick up where you left off.
                </p>
                <div className="not-found-actions">
                  <a className="btn btn-primary" href="#/">
                    Back to home
                  </a>
                  <a className="btn btn-outline" href="#/chapter/about">
                    Start at the beginning
                  </a>
                </div>
              </div>
            </main>
          )}
        </div>
      )}

      {route.name === 'home' && <Footer />}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
