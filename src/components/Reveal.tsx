import type { ReactNode } from 'react';
import { useReveal } from '../lib/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const { ref, state } = useReveal<HTMLDivElement>();

  const motionClass =
    state === 'hidden'
      ? 'reveal-hidden'
      : state === 'visible'
        ? 'reveal-visible'
        : '';

  return (
    <div
      ref={ref}
      style={delayMs > 0 && state === 'visible' ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal ${motionClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
