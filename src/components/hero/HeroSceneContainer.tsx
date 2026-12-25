import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import fallbackWebp960 from '../../assets/images/hero_studio_fallback.webp';
import fallbackWebp640 from '../../assets/images/hero_studio_fallback_640.webp';
import { SCENE_ITEMS, type SceneItemConfig, type SceneItemId } from './sceneItems';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

type FallbackReason = 'reduced-motion' | 'no-webgl' | 'error' | 'context-lost';

function hasWebGLInterface(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  return (
    typeof window.WebGL2RenderingContext === 'function' ||
    typeof window.WebGLRenderingContext === 'function'
  );
}

function checkReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('[HeroScene3D] Falling back to static image:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticFallback({ reason }: { reason?: FallbackReason }) {
  return (
    <img
      src={fallbackWebp960}
      srcSet={`${fallbackWebp640} 640w, ${fallbackWebp960} 960w`}
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 560px"
      width={960}
      height={717}
      alt="Four studio objects — a phone for apps, a browser window for websites, a camera lens for AI, and colour swatches for design"
      referrerPolicy="no-referrer"
      decoding="async"
      fetchPriority="high"
      className="h-full w-full object-cover"
      data-fallback-reason={reason}
    />
  );
}

interface HeroSceneContainerProps {
  theme: 'light' | 'dark';
}

export function HeroSceneContainer({ theme }: HeroSceneContainerProps) {
  const [canMount3D, setCanMount3D] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<FallbackReason | undefined>(undefined);
  const [activeId, setActiveId] = useState<SceneItemId | null>(null);

  // Lazy-mount the 3D scene right after first paint so headline & buttons never wait for Three.js
  useEffect(() => {
    if (checkReducedMotion()) {
      setFallbackReason('reduced-motion');
      return;
    }
    if (!hasWebGLInterface()) {
      setFallbackReason('no-webgl');
      return;
    }

    const timer = globalThis.setTimeout(() => {
      setFallbackReason(undefined);
      setCanMount3D(true);
    }, 60);

    return () => globalThis.clearTimeout(timer);
  }, []);

  // Live listener if user toggles OS reduced-motion setting
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      if (mq.matches) {
        setCanMount3D(false);
        setFallbackReason('reduced-motion');
      } else if (hasWebGLInterface()) {
        setFallbackReason(undefined);
        setCanMount3D(true);
      } else {
        setFallbackReason('no-webgl');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToService = useCallback((item: SceneItemConfig) => {
    const el = document.getElementById(item.targetId);
    if (el) {
      const reduce = checkReducedMotion();
      // Short beat on touch/click so user sees the object turn colour and lock inside viewfinder
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }, reduce ? 0 : 180);
    }
  }, []);

  const showInteractive3D = canMount3D && fallbackReason !== 'context-lost';

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        role="region"
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)]"
        aria-label="Interactive studio objects: Apps, Websites, AI, and Design"
      >
        {showInteractive3D ? (
          <SceneErrorBoundary fallback={<StaticFallback reason="error" />}>
            <Suspense fallback={<StaticFallback />}>
              <HeroScene3D
                activeId={activeId}
                onActiveChange={setActiveId}
                onSelectService={scrollToService}
                onContextLost={() => setFallbackReason('context-lost')}
                theme={theme}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <StaticFallback reason={fallbackReason} />
        )}
      </div>

      {/* Same four links as ordinary keyboard-accessible text */}
      <nav
        aria-label="Services quick links"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
      >
        {SCENE_ITEMS.map((item) => {
          const highlighted = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onMouseEnter={() => {
                if (showInteractive3D) setActiveId(item.id);
              }}
              onFocus={() => {
                if (showInteractive3D) setActiveId(item.id);
              }}
              onMouseLeave={() => {
                if (showInteractive3D) setActiveId(null);
              }}
              onBlur={() => {
                if (showInteractive3D) setActiveId(null);
              }}
              onClick={(e) => {
                e.preventDefault();
                scrollToService(item);
              }}
              className={`link-underline inline-flex min-h-[36px] items-center font-semibold transition-colors whitespace-nowrap ${
                highlighted
                  ? 'text-[var(--blue)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--blue)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
