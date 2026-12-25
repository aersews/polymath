import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { navigate } from '../lib/router';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [paused, setPaused] = useState(false);

  // Pause decorative SVG ambient drift when hero scrolls off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setPaused(!entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-wash relative overflow-hidden border-b border-[var(--line)]"
    >
      {/* Subtle geometric SVG accent (< 1 KB), compositor-only transform, paused off-screen */}
      <svg
        viewBox="0 0 600 400"
        aria-hidden="true"
        className={`hero-ambient pointer-events-none absolute -right-24 -top-16 h-[420px] w-[620px] text-[var(--accent)] opacity-[0.08] dark:opacity-[0.1] ${paused ? 'motion-paused' : ''}`}
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="440" cy="180" r="110" />
          <circle cx="440" cy="180" r="175" />
          <circle cx="440" cy="180" r="240" />
        </g>
      </svg>

      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="hero-stagger mb-4 text-sm text-[var(--ink-muted)]">
            <span>{PROFILE.location}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{PROFILE.availability}</span>
          </p>

          <h1 className="hero-stagger hero-delay-1 type-display mb-5 max-w-[18ch]">
            {PROFILE.hero.headline}
          </h1>

          <p className="hero-stagger hero-delay-2 mb-8 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {PROFILE.hero.subhead}
          </p>

          <div className="hero-stagger hero-delay-3 flex flex-wrap items-center gap-3">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#contact');
              }}
              className="hover-lift inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              <span>{PROFILE.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#work');
              }}
              className="hover-lift inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              {PROFILE.hero.secondaryCta}
            </a>
          </div>

          <p className="hero-stagger hero-delay-3 mt-6 text-xs text-[var(--ink-muted)]">
            {PROFILE.pricingNote}
          </p>
        </div>

        <div className="flex lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[400px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface-subtle)] lg:max-w-none lg:h-full">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/chandan-400.webp 400w, /images/chandan-480.webp 480w, /images/chandan-640.webp 640w, /images/chandan-800.webp 800w"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 400px, 420px"
              />
              <img
                src="/images/chandan-800.jpg"
                alt="Portrait of Chandan Kumar"
                width={800}
                height={800}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top lg:aspect-[4/4.1] lg:h-full"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
