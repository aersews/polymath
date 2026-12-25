import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { navigate } from '../lib/router';
import { ViewfinderCorners } from '../components/ViewfinderCorners';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[720px] px-5 py-20 sm:px-8">
      <div className="vf-frame rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-10">
        <ViewfinderCorners />
        <p className="tabular-nums text-sm font-semibold text-[var(--blue)]">404</p>
        <h1 className="type-display mt-2">Page not found</h1>
        <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--ink-secondary)]">
          That link does not exist on {PROFILE.domain}. Head back to the home page to browse selected work or request a quote.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="btn-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </a>
          <a
            href="/#work"
            onClick={(e) => {
              e.preventDefault();
              navigate('/#work');
            }}
            className="btn-secondary"
          >
            See my work
          </a>
        </div>
      </div>
    </section>
  );
}
