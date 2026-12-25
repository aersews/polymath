import type { CaseStudy } from '../content/types';

interface ProjectCoverProps {
  study: Pick<CaseStudy, 'index' | 'title' | 'category' | 'status' | 'coverMotif' | 'coverCaption'>;
  size?: 'card' | 'detail';
}

function CoverMotif({ motif }: { motif: CaseStudy['coverMotif'] }) {
  switch (motif) {
    case 'waves':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.22">
            <path d="M-20 140 Q80 80 180 130 T420 110" />
            <path d="M-20 160 Q80 100 180 150 T420 130" />
            <path d="M-20 180 Q80 120 180 170 T420 150" />
            <circle cx="315" cy="70" r="34" />
            <circle cx="315" cy="70" r="56" opacity="0.6" />
          </g>
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v${i}`} x1={60 + i * 46} y1={24} x2={60 + i * 46} y2={196} />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`h${i}`} x1={40} y1={32 + i * 40} x2={360} y2={32 + i * 40} />
            ))}
            <circle cx="244" cy="112" r="44" opacity="0.9" />
            <circle cx="244" cy="112" r="14" opacity="0.9" />
          </g>
        </svg>
      );
    case 'nodes':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.22">
            <line x1="90" y1="70" x2="210" y2="55" />
            <line x1="210" y1="55" x2="315" y2="110" />
            <line x1="90" y1="70" x2="150" y2="155" />
            <line x1="150" y1="155" x2="210" y2="55" />
            <line x1="150" y1="155" x2="315" y2="110" />
            <line x1="210" y1="55" x2="265" y2="170" />
            <circle cx="90" cy="70" r="10" />
            <circle cx="210" cy="55" r="14" />
            <circle cx="315" cy="110" r="10" />
            <circle cx="150" cy="155" r="12" />
            <circle cx="265" cy="170" r="8" />
          </g>
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.22">
            <rect x="78" y="42" width="180" height="106" rx="6" />
            <rect x="114" y="62" width="180" height="106" rx="6" />
            <rect x="150" y="82" width="180" height="106" rx="6" />
          </g>
        </svg>
      );
    case 'mesh':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.22">
            <path d="M50 185 L120 75 L205 145 L285 52 L355 160" />
            <path d="M50 140 L145 120 L225 65 L310 135 L365 88" />
            <path d="M85 45 L180 185 L270 115 L340 190" />
            <line x1="120" y1="75" x2="225" y2="65" />
            <line x1="205" y1="145" x2="310" y2="135" />
          </g>
        </svg>
      );
  }
}

/**
 * Honest editorial cover frame for case studies without polished screenshots yet.
 * Deliberately avoids drawing fake app UIs or fake dashboards.
 */
export function ProjectCover({ study, size = 'card' }: ProjectCoverProps) {
  const heightClass = size === 'detail' ? 'aspect-[16/8]' : 'aspect-[16/10]';

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] p-5 sm:p-6 flex flex-col justify-between`}
      role="img"
      aria-label={study.coverCaption}
    >
      <div className="pointer-events-none absolute inset-0 text-[var(--accent)]">
        <CoverMotif motif={study.coverMotif} />
      </div>

      <div className="relative flex items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
        <span className="font-mono tabular-nums">{study.index}</span>
        <span>{study.status}</span>
      </div>

      <div className="relative">
        <p
          className={
            size === 'detail'
              ? 'font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl'
              : 'font-display text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl'
          }
        >
          {study.title}
        </p>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          {study.coverMotif === 'mesh'
            ? 'Paper figure preview coming soon'
            : 'Screenshot coming soon'}
        </p>
      </div>
    </div>
  );
}
