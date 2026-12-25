import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { navigate } from '../lib/router';
import { HeroSceneContainer } from './hero/HeroSceneContainer';

interface HeroProps {
  theme: 'light' | 'dark';
  onGetQuote: () => void;
}

export function Hero({ theme, onGetQuote }: HeroProps) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-24">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="type-display max-w-[15ch] text-left">
            {PROFILE.hero.headline}
          </h1>

          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.hero.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onGetQuote();
              }}
              className="btn-primary"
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
              className="btn-secondary"
            >
              {PROFILE.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right slot: interactive 3D studio scene (lazy-loaded with static fallback & text links) */}
        <div className="lg:col-span-6">
          <HeroSceneContainer theme={theme} />
        </div>
      </div>
    </section>
  );
}
