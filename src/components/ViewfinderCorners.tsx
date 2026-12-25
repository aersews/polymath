interface ViewfinderCornersProps {
  className?: string;
}

/**
 * Reusable 4-corner camera viewfinder bracket motif.
 * Strictly uses --yellow (#F2B705) with compositor-only transform transitions.
 */
export function ViewfinderCorners({ className = '' }: ViewfinderCornersProps) {
  return (
    <>
      <span className={`vf-corner vf-corner-tl ${className}`} aria-hidden="true" />
      <span className={`vf-corner vf-corner-tr ${className}`} aria-hidden="true" />
      <span className={`vf-corner vf-corner-bl ${className}`} aria-hidden="true" />
      <span className={`vf-corner vf-corner-br ${className}`} aria-hidden="true" />
    </>
  );
}
