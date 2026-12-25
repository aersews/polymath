import { useState } from 'react';
import type { CaseStudy } from '../content/types';
import { ViewfinderCorners } from './ViewfinderCorners';

interface ProjectCoverProps {
  study: Pick<
    CaseStudy,
    | 'slug'
    | 'title'
    | 'screenshot'
    | 'screenshotAlt'
  >;
  size?: 'feature' | 'detail';
  transitionName?: string;
}

/**
 * Renders a real project screenshot inside the viewfinder frame when provided in the data file.
 * Returns null when no image exists yet (never shows empty frames or pending notices).
 */
export function ProjectCover({
  study,
  size = 'feature',
  transitionName,
}: ProjectCoverProps) {
  const [imageError, setImageError] = useState(false);

  if (!study.screenshot?.trim() || imageError) {
    return null;
  }

  const aspectClass = size === 'detail' ? 'aspect-[16/9]' : 'aspect-[16/10]';
  const vtStyle = transitionName ? { viewTransitionName: transitionName } : undefined;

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
