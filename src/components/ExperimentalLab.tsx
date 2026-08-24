import React, { useState } from 'react';
import { LAB_EXPERIMENTS } from '../data/portfolioData';
import { LabExperiment } from '../types';
import { playClickTone, playHoverTone } from '../utils/sound';
import { FlaskConical, Terminal, ExternalLink, Filter, Sparkles } from 'lucide-react';

export const ExperimentalLab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<LabExperiment | null>(LAB_EXPERIMENTS[0]);

  const categories = ['All', 'Automation', 'AI & Tools', 'Web & UI', 'Video & Media', 'Utility'];

  const filteredExperiments = selectedCategory === 'All'
    ? LAB_EXPERIMENTS
    : LAB_EXPERIMENTS.filter((exp) => exp.category === selectedCategory);

  return (
    <section
      id="lab"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          04 / The Experimental Archive & Lab
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2
            id="lab-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-3"
          >
            THE EXPERIMENTAL LAB
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-base md:text-lg leading-relaxed">
            Curiosity in action. An authentic log of tools, plugins, pipelines, UI explorations, and digital experiments built over years of daily tinkering.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-200/80 border border-white/5 dark:border-white/5 light:border-black/5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                playClickTone();
              }}
              onMouseEnter={() => playHoverTone(490)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-neutral-950 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Experiments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredExperiments.map((exp) => (
          <div
            key={exp.id}
            id={`experiment-card-${exp.id}`}
            onMouseEnter={() => {
              setActiveItem(exp);
              playHoverTone(520);
            }}
            className="editorial-card p-6 rounded-3xl flex flex-col justify-between group hover:border-amber-500/40 transition-all duration-300 relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  {exp.category} · {exp.year}
                </span>
                {exp.highlight && (
                  <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    <Sparkles className="w-2.5 h-2.5" />
                    Key Tool
                  </span>
                )}
              </div>

              <h3 className="font-display font-bold text-lg text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-amber-400 transition-colors mb-2">
                {exp.title}
              </h3>

              <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs leading-relaxed mb-4">
                {exp.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5 space-y-3">
              <div className="flex flex-wrap gap-1">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-800/80 dark:bg-neutral-800/80 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-500 italic">
                Outcome: {exp.outcome}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
