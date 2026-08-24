import React, { useState } from 'react';
import { RESEARCH_PAPER } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { Award, FileText, Cpu, CheckCircle2, Microscope, ArrowRight } from 'lucide-react';

export const ResearchSection: React.FC = () => {
  const [activeArch, setActiveArch] = useState(0);

  return (
    <section
      id="research"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          05 / Academic Inquiry & Scientific Research
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      {/* Section Transition Concept */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-xs mb-3">
          <Microscope className="w-3.5 h-3.5" />
          <span>FROM BUILDING → TO UNDERSTANDING</span>
        </div>

        <h2
          id="research-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          When I&apos;m not building, I research
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg max-w-3xl leading-relaxed">
          Building apps taught me the &quot;how.&quot; Doing proper research forced me into the &quot;why&quot; — and how deep learning actually behaves once you put it on hardware that can&apos;t keep up.
        </p>
      </div>

      {/* Main Research Card */}
      <div className="editorial-card p-8 md:p-12 rounded-3xl relative overflow-hidden bg-gradient-to-br from-neutral-900/90 via-neutral-900/60 to-neutral-950/90 dark:from-neutral-900/90 dark:via-neutral-900/60 dark:to-neutral-950/90 light:from-white light:to-neutral-100 border border-white/10 dark:border-white/10 light:border-black/10 shadow-2xl">
        {/* Best Paper Award Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10 dark:border-white/10 light:border-black/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-xs text-amber-400 tracking-wider uppercase font-bold block">
                {RESEARCH_PAPER.award}
              </span>
              <span className="font-sans text-xs text-neutral-400">
                {RESEARCH_PAPER.subtitle}
              </span>
            </div>
          </div>

          <span className="font-mono text-xs px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 border border-white/5">
            {RESEARCH_PAPER.category}
          </span>
        </div>

        {/* Paper Title & Abstract */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight leading-snug">
              “{RESEARCH_PAPER.title}”
            </h3>

            <div className="space-y-3">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block">
                Research Abstract & Problem Formulation
              </span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed">
                {RESEARCH_PAPER.abstract}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-950/50 dark:bg-neutral-950/50 light:bg-neutral-100 border border-white/5">
              <span className="font-mono text-[11px] text-amber-400 block mb-1">
                The Core Motivation
              </span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs italic leading-relaxed">
                {RESEARCH_PAPER.coreMotivation}
              </p>
            </div>
          </div>

          {/* Right Column: Comparative Architectures Evaluated */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block">
              CNN Architectures Evaluated:
            </span>

            <div className="space-y-3">
              {RESEARCH_PAPER.architecturesAnalyzed.map((arch, idx) => (
                <div
                  key={arch.name}
                  onClick={() => {
                    setActiveArch(idx);
                    playClickTone();
                  }}
                  onMouseEnter={() => playHoverTone(500)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    activeArch === idx
                      ? 'bg-neutral-800/90 dark:bg-neutral-800/90 light:bg-white border-amber-500/50 shadow-md ring-1 ring-amber-500/20'
                      : 'bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display font-bold text-sm text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                      {arch.name}
                    </span>
                    <Cpu className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="font-mono text-[11px] text-amber-400/90 block mb-1">
                    {arch.role}
                  </span>
                  <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs">
                    {arch.efficiencyFocus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="pt-8 border-t border-white/10 dark:border-white/10 light:border-black/10">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-4">
            Empirical Findings & Insights
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RESEARCH_PAPER.keyInsights.map((insight, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                  {insight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
