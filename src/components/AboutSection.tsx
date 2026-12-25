import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--line)] py-16 md:py-24">
      <Reveal className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-4">
          <div className="w-full max-w-[300px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface-subtle)] lg:max-w-none">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/chandan-400.webp 400w, /images/chandan-480.webp 480w, /images/chandan-640.webp 640w"
                sizes="(max-width: 1024px) 300px, 340px"
              />
              <img
                src="/images/chandan-800.jpg"
                alt="Chandan Kumar"
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top"
              />
            </picture>
          </div>
          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            {PROFILE.shortName} · {PROFILE.location}
          </p>
        </div>

        <div className="lg:col-span-8">
          <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
            About
          </p>
          <h2 className="type-h2 mb-6">
            Diploma to independent websites to applied AI
          </h2>

          <div className="space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] max-w-[65ch]">
            {PROFILE.about.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Compact creator mention (moved off main section per preference) */}
          <div className="mt-8 border-t border-[var(--line)] pt-6 max-w-[65ch]">
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.about.creatorNote.text}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={PROFILE.links.krcBlog}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1 font-medium text-[var(--accent)]"
              >
                <span>KRC Pictures blog</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.youtubeKrc}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1 font-medium text-[var(--accent)]"
              >
                <span>KRC Pictures YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.youtubeCurrent}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1 font-medium text-[var(--accent)]"
              >
                <span>@aiwithaersews</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Secondary action: internship / full-time role */}
          <div className="mt-8 border-t border-[var(--line)] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between max-w-[65ch]">
            <div>
              <p className="text-sm font-semibold text-[var(--ink)]">
                {PROFILE.about.hiringCta.label}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                {PROFILE.about.hiringCta.note}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {PROFILE.links.resumePdf ? (
                <a
                  href={PROFILE.links.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] whitespace-nowrap"
                >
                  <span>View resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={`mailto:${PROFILE.email}?subject=Resume%20request%20%E2%80%94%20internship%20or%20role`}
                  className="link-underline text-xs font-semibold text-[var(--accent)] whitespace-nowrap"
                >
                  Request resume PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
