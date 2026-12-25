import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type Route =
  | { kind: 'home' }
  | { kind: 'project'; slug: string }
  | { kind: 'not-found'; path: string };

function canUseViewTransitions(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return typeof document.startViewTransition === 'function';
}

export function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { kind: 'home' };
  }
  const projectMatch = /^\/work\/([a-z0-9-]+)$/.exec(clean);
  if (projectMatch && projectMatch[1]) {
    return { kind: 'project', slug: projectMatch[1] };
  }
  return { kind: 'not-found', path: clean };
}

export function navigate(to: string): void {
  if (typeof window === 'undefined') return;

  const url = new URL(to, window.location.origin);
  const hash = url.hash;
  const targetPath = url.pathname;

  // Same-page anchor jump — no route transition needed
  if (window.location.pathname === targetPath && hash) {
    window.history.pushState({}, '', `${targetPath}${hash}`);
    const el = document.getElementById(hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    return;
  }

  const updateDom = () => {
    window.history.pushState({}, '', `${targetPath}${hash}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const scrollAfter = () => {
    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
          return;
        }
        window.scrollTo({ top: 0 });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  if (canUseViewTransitions()) {
    document.startViewTransition(() => {
      flushSync(() => {
        updateDom();
      });
      scrollAfter();
    });
    return;
  }

  updateDom();
  scrollAfter();
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? { kind: 'home' } : parseRoute(window.location.pathname),
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return route;
}
