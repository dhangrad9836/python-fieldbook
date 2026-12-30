import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'chapter'; id: string; lab?: string };

export function parseHash(hash: string = window.location.hash): Route {
  const raw = hash.replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'chapter' && segments[1]) {
    const params = new URLSearchParams(queryPart);
    const lab = params.get('lab') ?? undefined;
    return { name: 'chapter', id: decodeURIComponent(segments[1]), lab };
  }

  return { name: 'home' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

export function chapterHref(chapterId: string, labId?: string): string {
  const base = `#/chapter/${encodeURIComponent(chapterId)}`;
  return labId ? `${base}?lab=${encodeURIComponent(labId)}` : base;
}
