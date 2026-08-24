import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { ArrowDown, Sparkles, Compass, Terminal, ShieldCheck } from 'lucide-react';

const DYNAMIC_EXPLORATIONS = [
  'Artificial Intelligence',
  'Full-Stack Systems',
  'Creative Interfaces',
  'Algorithmic Research',
  'Edge Computer Vision',
  'Automated Workflows',
  'Product Design',
  'Deep Curiosity',
];

export const HeroSection: React.FC = () => {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentWordIdx((prev) => (prev + 1) % DYNAMIC_EXPLORATIONS.length);
        setIsFading(false);
      }, 350);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Top Meta Badges */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        {/* Polymath Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="font-mono text-xs text-amber-400 tracking-wider font-medium uppercase">
            The Polymath Identity
          </span>
        </div>

        {/* Current Academic / Builder Context */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-200/50 px-3.5 py-1.5 rounded-full border border-white/5 dark:border-white/5 light:border-black/5">
          <Terminal className="w-3.5 h-3.5 text-amber-400" />
          <span>B.Tech CSE-AI (4th Sem) · Started coding seriously 2023</span>
        </div>
      </div>

      {/* Center Statement & Manifesto Opening */}
      <div className="my-auto py-12 md:py-20 flex flex-col items-start max-w-5xl">
        {/* Name Title */}
        <h1
          id="hero-name-heading"
          className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter text-neutral-100 dark:text-neutral-100 light:text-neutral-900 leading-[0.95] mb-6 select-none"
        >
          {PERSONAL_INFO.name.toUpperCase()}
        </h1>

        {/* Core Polymath Concept */}
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-2 mb-8">
          <span className="font-display text-2xl sm:text-4xl md:text-5xl font-semibold text-neutral-300 dark:text-neutral-300 light:text-neutral-700 tracking-tight">
            I explore
          </span>
          <div className="h-10 sm:h-14 md:h-16 flex items-center overflow-hidden">
            <span
              id="hero-dynamic-term"
              className={`font-display text-2xl sm:text-4xl md:text-5xl font-bold text-amber-400 tracking-tight transition-all duration-300 ${
                isFading ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
              }`}
            >
              {DYNAMIC_EXPLORATIONS[currentWordIdx]}.
            </span>
          </div>
        </div>

        {/* Supporting Narrative Description */}
        <p className="font-sans text-lg sm:text-xl md:text-2xl text-neutral-400 dark:text-neutral-400 light:text-neutral-600 font-normal leading-relaxed max-w-3xl mb-10 text-pretty">
          Some weeks I&apos;m knee-deep in a neural network. Other weeks I&apos;m shipping a feature or arguing with a button that won&apos;t sit right. <span className="text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-medium">Tech</span>, <span className="text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-medium">AI</span>, <span className="text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-medium">design</span>, and just making things — I never really found a reason to pick only one.
        </p>

        {/* Quick Action Matrix */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#langwizz"
            id="hero-cta-project"
            onClick={() => playClickTone()}
            onMouseEnter={() => playHoverTone(500)}
            className="px-6 py-3 rounded-xl bg-amber-500 text-neutral-950 font-semibold text-sm hover:bg-amber-400 transition-all duration-200 shadow-lg shadow-amber-500/20 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Explore 1.5+ Years on Langwizz</span>
          </a>

          <a
            href="#polymath"
            id="hero-cta-ecosystem"
            onClick={() => playClickTone()}
            onMouseEnter={() => playHoverTone(460)}
            className="px-6 py-3 rounded-xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white text-neutral-200 dark:text-neutral-200 light:text-neutral-800 border border-white/10 dark:border-white/10 light:border-black/10 font-semibold text-sm hover:border-amber-500/40 hover:text-amber-400 transition-all duration-200 flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>The Polymath Ecosystem</span>
          </a>
        </div>
      </div>

      {/* Bottom Information Row & Scroll Invitation */}
      <div className="pt-8 border-t border-white/5 dark:border-white/5 light:border-black/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Core Philosophical Quote Hint */}
        <div className="flex items-center gap-3 text-neutral-400 dark:text-neutral-400 light:text-neutral-600 font-mono text-xs max-w-md">
          <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Driven by ethical rigor & understanding the real problem beneath the requested solution.</span>
        </div>

        {/* Scroll down trigger */}
        <a
          href="#manifesto"
          id="hero-scroll-invitation"
          onClick={() => playClickTone()}
          onMouseEnter={() => playHoverTone(520)}
          className="group flex items-center gap-3 text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer"
        >
          <div className="flex flex-col items-end">
            <span className="font-mono text-xs tracking-widest uppercase text-neutral-300 dark:text-neutral-300 light:text-neutral-700 group-hover:text-amber-400">
              Begin Exploration
            </span>
            <span className="font-mono text-[10px] text-neutral-500">Scroll down</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-white/10 group-hover:border-amber-400 flex items-center justify-center transition-all duration-300 group-hover:translate-y-0.5">
            <ArrowDown className="w-3.5 h-3.5 group-hover:text-amber-400" />
          </div>
        </a>
      </div>
    </section>
  );
};
