import { AWARDS, EDUCATION, PUBLICATIONS } from '../content/credentials';
import { Reveal } from './Reveal';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-16 md:py-24"
    >
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-12 max-w-[54ch]">
          <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
            Credentials
          </p>
          <h2 className="type-h2">Education, papers and recognition</h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Education & Awards */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-muted)] mb-4">
                Education
              </h3>
              <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {EDUCATION.map((entry) => (
                  <li key={entry.program} className="py-4">
                    <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                      {entry.period}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                      {entry.program}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)]">
                      {entry.institution}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      {entry.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-muted)] mb-4">
                Recognition &amp; participation
              </h3>
              <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {AWARDS.map((award) => (
                  <li key={`${award.title}-${award.event}`} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {award.title}
                      </p>
                      <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                        {award.year}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-secondary)]">
                      {award.event}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      {award.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Publications */}
          <div className="lg:col-span-6">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--ink-muted)] mb-4">
              Research papers
            </h3>
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {PUBLICATIONS.map((pub) => (
                <li key={pub.title} className="py-5">
                  <p className="text-xs font-medium text-[var(--accent)]">
                    {pub.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-[var(--ink)]">
                    {pub.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {pub.venue}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {pub.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[var(--ink-muted)]">
              Certificate IDs and paper abstracts are available on request by email.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
