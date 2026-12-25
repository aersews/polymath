import { ArrowUpRight } from 'lucide-react';
import { PROOF_LINE } from '../content/credentials';
import { navigate } from '../lib/router';

export function ProofStrip() {
  if (PROOF_LINE.length === 0) return null;

  return (
    <section
      aria-label="Recognition"
      className="border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-8 gap-y-3 px-5 py-5 sm:px-8">
        {PROOF_LINE.map((item, idx) => (
          <div key={item.href} className="inline-flex items-center gap-8">
            <a
              href={item.href}
              onClick={(e) => {
                if (item.external) return;
                e.preventDefault();
                navigate(item.href);
              }}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="link-underline group inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--blue)] transition-colors whitespace-nowrap"
            >
              <span>{item.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--blue)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            {idx < PROOF_LINE.length - 1 && (
              <span
                className="hidden h-4 w-px bg-[var(--line-strong)] sm:inline-block"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
