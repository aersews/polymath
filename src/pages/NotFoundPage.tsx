import { ArrowLeft } from 'lucide-react';
import { navigate } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-xs text-[var(--ink-muted)]">404</p>
      <h1 className="type-display mt-3">Page not found</h1>
      <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
        That link does not exist on aersews.in. Head back to the home page to view services, case studies, or get in touch.
      </p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigate('/');
        }}
        className="hover-lift mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to home</span>
      </a>
    </section>
  );
}
