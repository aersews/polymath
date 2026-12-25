import { useState } from 'react';
import type { CaseStudy } from '../content/types';
import { ViewfinderCorners } from './ViewfinderCorners';

interface ProjectCoverProps {
  study: Pick<
    CaseStudy,
    | 'slug'
    | 'index'
    | 'title'
    | 'category'
    | 'status'
    | 'coverMotif'
    | 'coverCaption'
    | 'screenshot'
    | 'screenshotAlt'
  >;
  size?: 'feature' | 'detail';
  transitionName?: string;
}

function FocusDiagram({ motif }: { motif: CaseStudy['coverMotif'] }) {
  switch (motif) {
    case 'waves':
      return (
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.24">
            <path d="M-10 155 Q95 95 210 145 T430 125" />
            <path d="M-10 180 Q95 120 210 170 T430 150" />
            <path d="M-10 205 Q95 145 210 195 T430 175" />
            <circle cx="315" cy="84" r="32" />
            <circle cx="315" cy="84" r="54" strokeDasharray="4 5" />
          </g>
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.22">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v${i}`} x1={54 + i * 52} y1={28} x2={54 + i * 52} y2={232} />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`h${i}`} x1={32} y1={42 + i * 44} x2={388} y2={42 + i * 44} />
            ))}
            <circle cx="262" cy="130" r="46" opacity="0.9" />
            <circle cx="262" cy="130" r="14" opacity="0.9" />
          </g>
        </svg>
      );
    case 'mesh':
      return (
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.24">
            <path d="M40 215 L125 82 L215 162 L305 56 L385 184" />
            <path d="M40 164 L152 136 L242 74 L330 156 L390 102" />
            <path d="M90 50 L185 215 L286 128 L360 220" />
            <line x1="125" y1="82" x2="242" y2="74" />
            <line x1="215" y1="162" x2="330" y2="156" />
          </g>
        </svg>
      );
    case 'nodes':
      return (
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.24">
            <line x1="88" y1="84" x2="215" y2="62" />
            <line x1="215" y1="62" x2="335" y2="128" />
            <line x1="88" y1="84" x2="154" y2="180" />
            <line x1="154" y1="180" x2="215" y2="62" />
            <line x1="154" y1="180" x2="335" y2="128" />
            <line x1="215" y1="62" x2="275" y2="205" />
            <circle cx="88" cy="84" r="11" />
            <circle cx="215" cy="62" r="15" />
            <circle cx="335" cy="128" r="11" />
            <circle cx="154" cy="180" r="13" />
            <circle cx="275" cy="205" r="9" />
          </g>
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.24">
            <rect x="68" y="46" width="196" height="118" rx="6" />
            <rect x="112" y="72" width="196" height="118" rx="6" />
            <rect x="156" y="98" width="196" height="118" rx="6" />
          </g>
        </svg>
      );
  }
}

/**
 * Renders a real project screenshot when provided in the data file,
 * or a calm camera-viewfinder frame pending real screenshots (no fake UIs).
 */
export function ProjectCover({
  study,
  size = 'feature',
  transitionName,
}: ProjectCoverProps) {
  const [imageError, setImageError] = useState(false);
  const aspectClass = size === 'detail' ? 'aspect-[16/9]' : 'aspect-[16/10]';
  const vtStyle = transitionName ? { viewTransitionName: transitionName } : undefined;

  if (study.screenshot && !imageError) {
    return (
      <div
        style={vtStyle}
        className={`vf-frame ${aspectClass} w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)]`}
      >
        <ViewfinderCorners />
        <img
          src={study.screenshot}
          alt={study.screenshotAlt || `${study.title} screenshot`}
          loading={size === 'detail' ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={vtStyle}
      className={`vf-frame ${aspectClass} flex w-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] p-6 sm:p-8`}
      role="img"
      aria-label={study.coverCaption}
    >
      <ViewfinderCorners />

      <div className="pointer-events-none absolute inset-0 text-[var(--blue)]">
        <FocusDiagram motif={study.coverMotif} />
      </div>

      <div className="relative flex items-center justify-between gap-4 text-sm text-[var(--ink-muted)]">
        <span className="tabular-nums font-medium">{study.index}</span>
        <span>{study.status}</span>
      </div>

      <div className="relative">
        <p
          className={
            size === 'detail'
              ? 'font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl'
              : 'font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl'
          }
        >
          {study.title}
        </p>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
          {study.coverMotif === 'mesh'
            ? 'Paper figure pending'
            : 'Screenshot pending'}
        </p>
      </div>
    </div>
  );
}
