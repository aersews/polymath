import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../content/faq';
import { Reveal } from './Reveal';

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-[var(--line)] py-16 md:py-24">
      <Reveal className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
            FAQ
          </p>
          <h2 className="type-h2">Common questions before starting</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Direct answers on quotes, timelines, code ownership, and what I will not take on.
          </p>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <Plus
                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
