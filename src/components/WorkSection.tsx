import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/projects';
import { navigate } from '../lib/router';
import { ProjectCover } from './ProjectCover';
import { Reveal } from './Reveal';

export function WorkSection() {
  return (
    <section id="work" className="border-b border-[var(--line)] py-16 md:py-24">
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
              Selected work
            </p>
            <h2 className="type-h2">Five case studies</h2>
          </div>
          <p className="max-w-[44ch] text-sm text-[var(--ink-secondary)]">
            Each project lists the problem, my role, stack, current status, and an honest limitation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {CASE_STUDIES.map((study, idx) => (
            <article
              key={study.slug}
              className={`group flex flex-col ${idx === 0 ? 'md:col-span-2 md:grid md:grid-cols-12 md:gap-8 md:items-center' : ''}`}
            >
              <a
                href={`/work/${study.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/work/${study.slug}`);
                }}
                className={`block hover-lift ${idx === 0 ? 'md:col-span-6' : ''}`}
              >
                <ProjectCover study={study} />
              </a>

              <div className={`flex flex-1 flex-col pt-5 ${idx === 0 ? 'md:col-span-6 md:pt-0' : ''}`}>
                <p className="text-xs text-[var(--ink-muted)]">
                  <span>{study.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{study.status}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="tabular-nums">{study.year}</span>
                </p>

                <h3 className="type-h3 mt-2">
                  <a
                    href={`/work/${study.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/work/${study.slug}`);
                    }}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {study.title}
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {study.summary}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                  <span className="font-medium text-[var(--ink-secondary)]">Limit: </span>
                  {study.limitation}
                </p>

                <div className="mt-auto pt-4">
                  <a
                    href={`/work/${study.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/work/${study.slug}`);
                    }}
                    className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] whitespace-nowrap"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
