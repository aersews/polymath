import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/projects';
import { PROFILE } from '../content/profile';
import type { CaseStudy } from '../content/types';
import { navigate } from '../lib/router';
import { ProjectCover } from '../components/ProjectCover';

interface CaseStudyPageProps {
  study: CaseStudy;
}

export function CaseStudyPage({ study }: CaseStudyPageProps) {
  const currentIdx = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const nextStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : undefined;

  return (
    <article className="pb-20 pt-10 md:pt-14">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <a
          href="/#work"
          onClick={(e) => {
            e.preventDefault();
            navigate('/#work');
          }}
          className="link-underline inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All selected work</span>
        </a>

        {/* Header */}
        <header className="mt-6 border-b border-[var(--line)] pb-8">
          <p className="text-xs text-[var(--ink-muted)]">
            <span>{study.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{study.status}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">{study.year}</span>
          </p>
          <h1 className="type-display mt-3">{study.title}</h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {study.subtitle}
          </p>
          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--ink-secondary)]">Role: </span>
            {study.role}
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{study.statusDetail}</span>
          </p>
        </header>

        {/* Honest Cover Frame */}
        <div className="my-10">
          <ProjectCover study={study} size="detail" />
        </div>

        {/* Metrics Strip */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-y border-[var(--line)] py-6 sm:grid-cols-2 lg:grid-cols-4">
          {study.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-[var(--ink-muted)]">{metric.label}</p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--ink)] tabular-nums">
                {metric.value}
              </p>
              {metric.note && (
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {metric.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Narrative Sections */}
        <div className="space-y-10 max-w-[68ch]">
          <section>
            <h2 className="type-h3 mb-3">Problem</h2>
            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              {study.problem}
            </p>
          </section>

          <section>
            <h2 className="type-h3 mb-3">What I built</h2>
            <ul className="space-y-2.5 text-base leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
              {study.whatIBuilt.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {study.recognition && (
            <section>
              <h2 className="type-h3 mb-3">Recognition</h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                {study.recognition}
              </p>
            </section>
          )}

          {study.note && (
            <section className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] p-5">
              <p className="text-xs font-semibold text-[var(--ink)]">Factual correction</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {study.note}
              </p>
            </section>
          )}

          {/* Mandatory Honest Limitation */}
          <section className="rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface)] p-6">
            <h2 className="text-sm font-semibold text-[var(--ink)]">
              Status &amp; limitations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {study.limitation}
            </p>
          </section>

          {/* Stack */}
          <section>
            <h2 className="type-h3 mb-3">Stack</h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {study.stack.join(' · ')}
            </p>
          </section>

          {/* Links */}
          <section className="flex flex-wrap items-center gap-4 pt-2">
            {study.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="hover-lift inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>{link.label}</span>
                {link.external && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
              className="hover-lift inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              <span>{PROFILE.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>
        </div>

        {/* Next case study */}
        {nextStudy && (
          <div className="mt-16 flex flex-col gap-2 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-[var(--ink-muted)]">Next case study</span>
            <a
              href={`/work/${nextStudy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/work/${nextStudy.slug}`);
              }}
              className="link-underline inline-flex items-center gap-1.5 font-display text-lg font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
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
