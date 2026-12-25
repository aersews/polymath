import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/projects';
import { navigate } from '../lib/router';
import { ProjectCover } from './ProjectCover';

export function WorkSection() {
  return (
    <section
      id="work"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[60ch]">
          <h2 className="type-h2">Selected work</h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)] sm:text-lg">
            Working builds, prototypes and applied research — shown with their real status and limits.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--line)] md:mt-16">
          {CASE_STUDIES.map((study, idx) => {
            const mediaFirstOnDesktop = idx % 2 === 1;

            return (
              <article
                key={study.slug}
                className="group grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* Media Frame */}
                <div
                  className={`lg:col-span-7 ${
                    mediaFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <a
                    href={`/work/${study.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/work/${study.slug}`);
                    }}
                    className="block rounded-[var(--radius-md)] focus-visible:outline-2"
                    aria-label={`Read ${study.title} case study`}
                  >
                    <ProjectCover
                      study={study}
                      size="feature"
                      transitionName={`project-cover-${study.slug}`}
                    />
                  </a>
                </div>

                {/* Narrative */}
                <div
                  className={`flex flex-col justify-center lg:col-span-5 ${
                    mediaFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="text-sm text-[var(--ink-muted)]">
                    <span className="tabular-nums font-semibold text-[var(--blue)]">
                      {study.index}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{study.category}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{study.year}</span>
                  </p>

                  <h3 className="type-h3 mt-2.5">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/work/${study.slug}`);
                      }}
                      className="hover:text-[var(--blue)] transition-colors"
                    >
                      {study.title}
                    </a>
                  </h3>

                  <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                    {study.summary}
                  </p>

                  {study.recognition && (
                    <p className="mt-3 max-w-[46ch] text-sm font-medium text-[var(--ink)]">
                      {study.recognition}
                    </p>
                  )}

                  {/* Honest limitation kept clearly visible */}
                  <p className="mt-4 max-w-[48ch] border-t border-[var(--line)] pt-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--ink-secondary)]">
                      Limit:{' '}
                    </span>
                    {study.limitation}
                  </p>

                  <div className="mt-5">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/work/${study.slug}`);
                      }}
                      className="link-underline inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
