import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Sparkles, HeartHandshake, Lightbulb, Compass, Code2, Cpu, Eye } from 'lucide-react';
import { playHoverTone } from '../utils/sound';

export const PersonalIdentity: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Editorial Chapter Marker */}
      <div className="flex items-center gap-3 mb-12">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          01 / Identity & Philosophy
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: The Manifesto Prose */}
        <div className="lg:col-span-7 space-y-8">
          <h2
            id="manifesto-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight leading-tight"
          >
            I&apos;ve never been great at staying in one lane.
          </h2>

          <div className="space-y-6 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-lg md:text-xl font-normal leading-relaxed">
            <p>
              I build things. I break things. I learn things. I question things.
            </p>
            <p>
              Some weeks I disappear into neural network architectures. Other times I&apos;ll spend an entire day nudging margins and micro-interactions until a screen finally feels right.
            </p>
            <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
              When something pulls me toward video editing, speech models, automation scripts, or a research paper on cracks in concrete — I follow it. Not to stack up resume lines, but because understanding how stuff works, from the chip up to the person using it, is the only way I know how to build anything worth using.
            </p>
            <p className="font-medium text-neutral-100 dark:text-neutral-100 light:text-neutral-900 border-l-2 border-amber-500 pl-4 italic">
              I have no idea where this curiosity leads next. That&apos;s kind of the whole point.
            </p>
          </div>

          {/* Core Ethical Foundation */}
          <div className="pt-6 border-t border-white/10 dark:border-white/10 light:border-black/10">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100/80 border border-white/5 dark:border-white/5 light:border-black/5">
              <HeartHandshake className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 text-base mb-1">
                  Technology in Service of Humanity
                </h3>
                <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-sm leading-relaxed">
                  I refuse to work on software designed to manipulate human vulnerability, exploit attention spans, or compromise human dignity. Technological power is meaningful only when bound to ethical restraint.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Quote Card & Polymath Manifestation */}
        <div className="lg:col-span-5 space-y-6">
          {/* Chandan's Core Quote Card */}
          <div 
            className="editorial-card p-8 rounded-3xl relative overflow-hidden bg-gradient-to-br from-neutral-900/90 to-neutral-950/90 dark:from-neutral-900/90 dark:to-neutral-950/90 light:from-white light:to-neutral-100"
            onMouseEnter={() => playHoverTone(480)}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <Sparkles className="w-6 h-6 text-amber-400 mb-6" />
            
            <blockquote className="font-display text-2xl md:text-3xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-semibold leading-snug tracking-tight mb-6">
              {PERSONAL_INFO.quote}
            </blockquote>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 dark:border-white/10 light:border-black/10">
              <div>
                <span className="font-display font-bold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
                  {PERSONAL_INFO.name}
                </span>
                <span className="block font-mono text-xs text-neutral-500">
                  Guiding Personal Axiom
                </span>
              </div>
              <span className="font-mono text-xs text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
                {PERSONAL_INFO.handle}
              </span>
            </div>
          </div>

          {/* Quick Pillars of Exploration */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/60 border border-white/5 dark:border-white/5 light:border-black/5">
              <Code2 className="w-4 h-4 text-blue-400 mb-2" />
              <h4 className="font-display font-semibold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">Engineering</h4>
              <p className="text-neutral-400 text-xs mt-1">Full-stack systems, real-time protocols, API mechanics.</p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/60 border border-white/5 dark:border-white/5 light:border-black/5">
              <Cpu className="w-4 h-4 text-amber-400 mb-2" />
              <h4 className="font-display font-semibold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">Intelligence</h4>
              <p className="text-neutral-400 text-xs mt-1">LLM pipelines, CNN benchmarks, agentic flows.</p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/60 border border-white/5 dark:border-white/5 light:border-black/5">
              <Eye className="w-4 h-4 text-pink-400 mb-2" />
              <h4 className="font-display font-semibold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">Visual Craft</h4>
              <p className="text-neutral-400 text-xs mt-1">UI design systems, video editing, pacing & color.</p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/60 border border-white/5 dark:border-white/5 light:border-black/5">
              <Compass className="w-4 h-4 text-emerald-400 mb-2" />
              <h4 className="font-display font-semibold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">Inquiry</h4>
              <p className="text-neutral-400 text-xs mt-1">Empirical research, books, questioning root causes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
