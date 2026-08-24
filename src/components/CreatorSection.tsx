import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { Youtube, Sparkles, Video, ArrowUpRight, Terminal, Radio, Flame } from 'lucide-react';

export const CreatorSection: React.FC = () => {
  const contentPillars = [
    {
      title: 'Frontier AI Tool Breakdowns',
      desc: 'Hands-on technical testing of newly released LLMs, multimodal vision systems, and generative tools.'
    },
    {
      title: 'Architectural Comparisons',
      desc: 'Benchmarking performance, token costs, context window tradeoffs, and real-world latency differences.'
    },
    {
      title: 'Workflow Automation Experiments',
      desc: 'Demonstrating how developers and creators can connect APIs, autonomous agents, and custom scripts.'
    }
  ];

  return (
    <section
      id="creator"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          09 / The Creator Dimension
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="editorial-card p-8 md:p-12 rounded-3xl relative overflow-hidden bg-gradient-to-br from-neutral-900/90 to-neutral-950/90 dark:from-neutral-900/90 dark:to-neutral-950/90 light:from-white light:to-neutral-100 border border-white/10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Creator Statement & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 font-mono text-xs">
              <Youtube className="w-3.5 h-3.5" />
              <span>{PERSONAL_INFO.youtubeHandle}</span>
            </div>

            <h2
              id="creator-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight leading-tight"
            >
              I don&apos;t just use tech. I poke at it and talk about it.
            </h2>

            <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-base leading-relaxed">
              If I can&apos;t explain a tool clearly, I probably don&apos;t get it yet. On YouTube as <span className="text-amber-400 font-semibold">{PERSONAL_INFO.youtubeHandle}</span> I test new AI models, benchmark dev tools, and share the messy experiments in public.
            </p>

            {/* Content Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {contentPillars.map((p) => (
                <div
                  key={p.title}
                  className="p-4 rounded-2xl bg-neutral-950/50 dark:bg-neutral-950/50 light:bg-neutral-100 border border-white/5"
                >
                  <span className="font-display font-bold text-xs text-neutral-100 dark:text-neutral-100 light:text-neutral-900 block mb-1">
                    {p.title}
                  </span>
                  <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-[11px] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href={PERSONAL_INFO.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                id="creator-youtube-cta"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(560)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-red-600/20"
              >
                <Youtube className="w-4 h-4" />
                <span>Explore @aiwithaersews on YouTube</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Broadcast Matrix Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-900 text-neutral-100 border border-white/10 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <span className="text-red-400 flex items-center gap-2 font-bold">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  YouTube Creator Channel
                </span>
                <span className="text-neutral-500 text-[10px]">Active Production</span>
              </div>

              <div className="space-y-3 font-sans text-xs">
                <div className="p-3 bg-neutral-900 rounded-xl border border-white/5">
                  <span className="text-amber-400 font-mono text-[10px] uppercase block mb-1">Channel Focus</span>
                  <p className="text-neutral-300">
                    Latest AI Developments, AI Tools, Technical Framework Comparisons & Interactive Experiments.
                  </p>
                </div>

                <div className="p-3 bg-neutral-900 rounded-xl border border-white/5">
                  <span className="text-amber-400 font-mono text-[10px] uppercase block mb-1">Creator Philosophy</span>
                  <p className="text-neutral-300 italic">
                    “Explaining an idea aloud is the fastest way to expose gaps in your own understanding.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
