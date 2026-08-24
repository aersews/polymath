import React from 'react';
import { CURRENTLY_EXPLORING } from '../data/portfolioData';
import { playHoverTone } from '../utils/sound';
import { Compass, Sparkles, HelpCircle, ArrowUpRight } from 'lucide-react';

export const WhatsNextSection: React.FC = () => {
  return (
    <section
      id="whats-next"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          11 / Open Horizons & Uncharted Frontiers
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="mb-12 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono text-xs mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>STILL BECOMING</span>
        </div>

        <h2
          id="whats-next-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          THERE IS NO FINAL VERSION OF CHANDAN YET.
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
          The future is not a predetermined career ladder; it is a laboratory for continuous curiosity. Here are the open frontiers I am actively dissecting.
        </p>
      </div>

      {/* Grid of Currently Exploring Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CURRENTLY_EXPLORING.map((item) => (
          <div
            key={item.domain}
            onMouseEnter={() => playHoverTone(540)}
            className="editorial-card p-8 rounded-3xl flex flex-col justify-between group hover:border-amber-500/40 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                  {item.stage}
                </span>
                <Sparkles className="w-4 h-4 text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>

              <h3 className="font-display font-bold text-xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2">
                {item.domain}
              </h3>

              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed mb-6">
                {item.focus}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-950/50 dark:bg-neutral-950/50 light:bg-neutral-100 border border-white/5">
              <span className="font-mono text-[11px] text-amber-400 block mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-3 h-3" />
                Active Inquiry Question:
              </span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs italic">
                “{item.curiosityQuestion}”
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
