import { PROFILE } from '../content/profile';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-16 md:py-24"
    >
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-12 max-w-[52ch]">
          <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
            How I work
          </p>
          <h2 className="type-h2">Clear scope, weekly progress, full handover</h2>
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROFILE.process.map((item) => (
            <li
              key={item.step}
              className="flex flex-col border-t border-[var(--line-strong)] pt-5"
            >
              <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                {item.step}
              </span>
              <h3 className="type-h3 mt-2">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-8 md:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">Payment terms</p>
            <p className="mt-1 text-sm font-medium text-[var(--ink)]">
              {PROFILE.paymentTerms.summary}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">Ownership</p>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {PROFILE.paymentTerms.ownership}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">Revisions</p>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {PROFILE.paymentTerms.revisions}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
