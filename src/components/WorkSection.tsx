import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
            Live web apps, prototypes and applied research — full details and limits are on each case study page.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--line)] border-t border-[var(--line)] md:mt-14">
          {CASE_STUDIES.map((study, idx) => {
            const hasImage = Boolean(study.screenshot?.trim());
            const mediaFirstOnDesktop = idx % 2 === 1;
            const statusLabel = study.statusTag?.trim() || study.status;
            const benefitLine = study.benefitLine?.trim() || study.headline?.trim() || study.summary;

            if (!hasImage) {
              return (
                <article
                  key={study.slug}
                  className="grid grid-cols-1 gap-5 py-9 lg:grid-cols-12 lg:items-baseline lg:gap-10"
                >
                  <div className="lg:col-span-5">
                    <p className="text-sm text-[var(--ink-muted)]">
                      <span className="tabular-nums font-semibold text-[var(--blue)]">
                        {study.index}
                      </span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-[var(--ink-secondary)]">
                        {statusLabel}
                      </span>
                    </p>

                    <h3 className="type-h3 mt-2">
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
                  </div>

                  <div className="lg:col-span-7">
                    <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                      {benefitLine}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--blue)] transition-colors"
                        >
                          <span>Visit live site</span>
                          <ArrowUpRight className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
                        </a>
                      )}

                      <a
                        href={`/work/${study.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/work/${study.slug}`);
                        }}
                        className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={study.slug}
                className="group grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* Media Frame (only rendered when a real screenshot exists) */}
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
                    <span className="font-medium text-[var(--ink-secondary)]">
                      {statusLabel}
                    </span>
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
                    {benefitLine}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--blue)] transition-colors"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/work/${study.slug}`);
                      }}
                      className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors"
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
