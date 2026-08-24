import React, { useState } from 'react';
import { THINKING_STEPS } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { 
  Eye, 
  HelpCircle, 
  Target, 
  Compass, 
  Wrench, 
  CheckCheck,
  ArrowRight,
  BrainCircuit
} from 'lucide-react';

export const ThinkingProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <Eye className="w-5 h-5" />;
      case 2: return <BrainCircuit className="w-5 h-5" />;
      case 3: return <HelpCircle className="w-5 h-5" />;
      case 4: return <Target className="w-5 h-5" />;
      case 5: return <Compass className="w-5 h-5" />;
      case 6: return <Wrench className="w-5 h-5" />;
      default: return <Eye className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="thinking"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          08 / Cognitive Methodology
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="mb-12 max-w-3xl">
        <h2
          id="thinking-process-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          I DON&apos;T START WITH THE SOLUTION.
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
          Anyone can write code for a requested specification. The real craft lies in diagnosing whether the requested solution actually addresses the irreducible core problem.
        </p>
      </div>

      {/* Interactive 6-Stage Loop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Stage Selector Cards */}
        <div className="lg:col-span-5 space-y-2.5">
          {THINKING_STEPS.map((st, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={st.step}
                id={`thinking-step-btn-${st.step}`}
                onClick={() => {
                  setActiveStep(idx);
                  playClickTone();
                }}
                onMouseEnter={() => playHoverTone(480 + idx * 20)}
                className={`w-full p-4 rounded-2xl text-left transition-all duration-200 flex items-center justify-between border ${
                  isSelected
                    ? 'bg-neutral-900 dark:bg-neutral-900 light:bg-white border-amber-500/60 shadow-lg ring-1 ring-amber-500/30'
                    : 'bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/50 border-white/5 dark:border-white/5 light:border-black/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                    isSelected ? 'bg-amber-500 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    0{st.step}
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm text-neutral-100 dark:text-neutral-100 light:text-neutral-900 block">
                      {st.name}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {st.subhead}
                    </span>
                  </div>
                </div>

                <ArrowRight className={`w-4 h-4 transition-transform ${
                  isSelected ? 'text-amber-400 translate-x-1' : 'text-neutral-600'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Right Column: Deep Stage Focus View */}
        <div className="lg:col-span-7">
          <div className="editorial-card p-8 md:p-10 rounded-3xl sticky top-28 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white backdrop-blur-xl border border-white/10 dark:border-white/10 light:border-black/10 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10 dark:border-white/10 light:border-black/10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
                  {getStepIcon(THINKING_STEPS[activeStep].step)}
                </div>
                <div>
                  <span className="font-mono text-xs text-amber-400 block uppercase">
                    Stage 0{THINKING_STEPS[activeStep].step} of 06
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    {THINKING_STEPS[activeStep].name}
                  </h3>
                </div>
              </div>

              <span className="font-mono text-xs text-neutral-400">
                {THINKING_STEPS[activeStep].subhead}
              </span>
            </div>

            <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-base leading-relaxed mb-8">
              {THINKING_STEPS[activeStep].description}
            </p>

            <div className="p-6 rounded-2xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-white/5">
              <span className="font-mono text-xs text-amber-400 uppercase tracking-widest block mb-2">
                Operational Axiom:
              </span>
              <p className="font-sans text-neutral-200 dark:text-neutral-200 light:text-neutral-800 text-sm italic leading-relaxed">
                {THINKING_STEPS[activeStep].quoteOrExample}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
