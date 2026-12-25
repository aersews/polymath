import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../content/faq';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="type-h2">FAQ</h2>
          <p className="mt-3 max-w-[30ch] text-base text-[var(--ink-secondary)]">
            Straight answers about quotes, timelines, ownership and working remotely.
          </p>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold text-[var(--ink)] hover:text-[var(--blue)] transition-colors"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus
                        className="h-4 w-4 shrink-0 text-[var(--blue)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Plus
                        className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="max-w-[62ch] pb-6 text-base leading-relaxed text-[var(--ink-secondary)]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
