import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/projects';
import { PROFILE } from '../content/profile';
import type { CaseStudy } from '../content/types';
import { navigate } from '../lib/router';
import { ProjectCover } from '../components/ProjectCover';
import { ViewfinderCorners } from '../components/ViewfinderCorners';

interface CaseStudyPageProps {
  study: CaseStudy;
  onGetQuote: (topic?: string) => void;
}

export function CaseStudyPage({ study, onGetQuote }: CaseStudyPageProps) {
  const currentIdx = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const nextStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : undefined;

  const hasProblem = Boolean(study.problem?.trim());
  const hasWhatIBuilt = study.whatIBuilt.length > 0;
  const hasRole = Boolean(study.role?.trim());
  const hasMedia = Boolean(study.screenshot?.trim() || study.videoUrl?.trim());
  const hasKeyDecisions = Boolean(study.keyDecisions && study.keyDecisions.length > 0);
  const hasResult = Boolean(study.result?.trim() || study.metrics.length > 0);
  const hasStatusAndLimits = Boolean(study.statusDetail?.trim() || study.limitation?.trim());
  const hasStack = study.stack.length > 0;
  const visibleLinks = study.links.filter((link) => Boolean(link.href?.trim()));

  const isDirectVideoFile = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  return (
    <article className="bg-[var(--bg)] pb-20 pt-10 md:pt-14">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <a
          href="/#work"
          onClick={(e) => {
            e.preventDefault();
            navigate('/#work');
          }}
          className="link-underline inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--blue)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Selected work</span>
        </a>

        {/* 1. Headline */}
        <header className="mt-6 border-b border-[var(--line)] pb-10">
          <p className="text-sm text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold text-[var(--blue)]">
              {study.index}
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[var(--ink)]">{study.title}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{study.category}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{study.year}</span>
          </p>

          <h1 className="type-display mt-3 max-w-[18ch] text-left">
            {study.headline?.trim() || study.title}
          </h1>

          {study.subtitle && (
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-[var(--ink-secondary)]">
              {study.subtitle}
            </p>
          )}

          {hasStack && (
            <p className="mt-4 max-w-[68ch] text-sm text-[var(--ink-muted)]">
              {study.stack.join(' · ')}
            </p>
          )}
        </header>

        {/* Body sections in exact requested order; empty sections are hidden */}
        <div className="divide-y divide-[var(--line)]">
          {/* 2. Problem */}
          {hasProblem && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">Problem</h2>
              <p className="max-w-[62ch] text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {study.problem}
              </p>
            </section>
          )}

          {/* 3. What I built */}
          {hasWhatIBuilt && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">What I built</h2>
              <ul className="max-w-[62ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {study.whatIBuilt.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 4. My role */}
          {hasRole && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">My role</h2>
              <div className="max-w-[62ch] md:col-span-8">
                <p className="text-base font-medium leading-relaxed text-[var(--ink)]">
                  {study.role}
                </p>
              </div>
            </section>
          )}

          {/* 5. Screenshots or video (hidden when empty) */}
          {hasMedia && (
            <section className="py-10">
              <h2 className="type-h3 mb-6">
                {study.videoUrl && study.screenshot
                  ? 'Screenshots and video'
                  : study.videoUrl
                    ? 'Video'
                    : 'Screenshots'}
              </h2>
              <div className="space-y-6">
                {study.screenshot && (
                  <ProjectCover
                    study={study}
                    size="detail"
                    transitionName={`project-cover-${study.slug}`}
                  />
                )}
                {study.videoUrl &&
                  (isDirectVideoFile(study.videoUrl) ? (
                    <div className="vf-frame overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)]">
                      <ViewfinderCorners />
                      <video
                        controls
                        preload="metadata"
                        className="aspect-video w-full bg-black"
                      >
                        <source src={study.videoUrl} />
                        Your browser does not support video playback.
                      </video>
                    </div>
                  ) : (
                    <a
                      href={study.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <span>{study.videoLabel || 'Watch demo video'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </section>
          )}

          {/* 6. Key decisions (hidden when empty) */}
          {hasKeyDecisions && study.keyDecisions && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">Key decisions</h2>
              <ul className="max-w-[62ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {study.keyDecisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 7. Result (with audit / clinical caveat placed directly beside results) */}
          {hasResult && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">Result</h2>
              <div className="space-y-6 md:col-span-8">
                {study.result && (
                  <p className="max-w-[62ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                    {study.result}
                  </p>
                )}

                {study.metrics.length > 0 && (
                  <div
                    className={
                      study.resultNote
                        ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start'
                        : 'grid grid-cols-1 gap-5 sm:grid-cols-2'
                    }
                  >
                    <dl
                      className={
                        study.resultNote
                          ? 'grid grid-cols-1 gap-5 border-t border-[var(--line)] pt-5 sm:grid-cols-2 lg:col-span-7'
                          : 'contents'
                      }
                    >
                      {study.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-xs text-[var(--ink-muted)]">
                            {metric.label}
                          </dt>
                          <dd className="tabular-nums mt-1 font-display text-xl font-bold text-[var(--ink)]">
                            {metric.value}
                          </dd>
                          {metric.note && (
                            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                              {metric.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </dl>

                    {study.resultNote && (
                      <aside
                        aria-label="Important context beside results"
                        className="rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface)] p-5 lg:col-span-5"
                      >
                        <p className="text-sm font-bold text-[var(--ink)]">
                          Read beside these results
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {study.resultNote}
                        </p>
                      </aside>
                    )}
                  </div>
                )}

                {study.metrics.length === 0 && study.resultNote && (
                  <aside
                    aria-label="Important context beside results"
                    className="max-w-[62ch] rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface)] p-5"
                  >
                    <p className="text-sm font-bold text-[var(--ink)]">
                      Read beside these results
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {study.resultNote}
                    </p>
                  </aside>
                )}
              </div>
            </section>
          )}

          {/* 8. Status and limits */}
          {hasStatusAndLimits && (
            <section className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10">
              <h2 className="type-h3 md:col-span-4">Status and limits</h2>
              <div className="max-w-[62ch] space-y-4 md:col-span-8">
                <div className="rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface)] p-5">
                  <p className="text-sm font-bold text-[var(--ink)]">
                    {study.status}
                  </p>
                  {study.statusDetail && (
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {study.statusDetail}
                    </p>
                  )}
                  {study.limitation && (
                    <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {study.limitation}
                    </p>
                  )}
                </div>

                {study.note && (
                  <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      Factual correction
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {study.note}
                    </p>
                  </div>
                )}

                {visibleLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {visibleLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="btn-secondary"
                      >
                        <span>{link.label}</span>
                        {link.external && (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* 9. Closing CTA: "Need something like this?" */}
        <section className="vf-frame vf-interactive mt-8 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-10">
          <ViewfinderCorners />
          <div className="relative">
            <h2 className="type-h2">Need something like this?</h2>
            <p className="mt-2 max-w-[46ch] text-base text-[var(--ink-secondary)]">
              Tell me what you are trying to build and get a fixed-scope quote within 24 hours.
            </p>
          </div>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onGetQuote(study.enquiryTopic);
            }}
            className="btn-primary relative"
          >
            <span>{PROFILE.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        {/* Next case study */}
        {nextStudy && (
          <div className="mt-14 flex flex-col gap-2 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm text-[var(--ink-muted)]">Next case study</span>
            <a
              href={`/work/${nextStudy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/work/${nextStudy.slug}`);
              }}
              className="link-underline inline-flex items-center gap-1.5 font-display text-xl font-bold text-[var(--ink)] hover:text-[var(--blue)] transition-colors"
            >
              <span>{nextStudy.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
