import React, { useState } from 'react';
import { TIMELINE_DATA } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { Milestone, Calendar, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const [activeYear, setActiveYear] = useState<string>('2024');

  const selectedMilestone = TIMELINE_DATA.find((m) => m.year === activeYear) || TIMELINE_DATA[TIMELINE_DATA.length - 1];

  return (
    <section
      id="evolution"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          10 / Chronological Evolution
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="mb-12 max-w-3xl">
        <h2
          id="timeline-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          AN UNBROKEN CHAIN OF EXPERIMENTS
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
          From 200+ photo editing compositions in 2017 to Python scripts, web servers, e-commerce stores, full-stack microservices, and AI research in 2024.
        </p>
      </div>

      {/* Interactive Year Selector Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {TIMELINE_DATA.map((milestone) => {
          const isSelected = activeYear === milestone.year;
          return (
            <button
              key={milestone.year}
              id={`timeline-year-${milestone.year}`}
              onClick={() => {
                setActiveYear(milestone.year);
                playClickTone();
              }}
              onMouseEnter={() => playHoverTone(500)}
              className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-semibold whitespace-nowrap transition-all duration-200 border flex items-center gap-2 ${
                isSelected
                  ? 'bg-amber-500 text-neutral-950 border-amber-500 shadow-lg shadow-amber-500/20 font-bold'
                  : 'bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-200/60 text-neutral-400 border-white/5 hover:text-neutral-100'
              }`}
            >
              <span>{milestone.year}</span>
              {milestone.isActiveNow && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Year Milestone Deep View */}
      <div className="editorial-card p-8 md:p-12 rounded-3xl relative overflow-hidden bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white backdrop-blur-xl border border-white/10 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10 dark:border-white/10 light:border-black/10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-400 mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{selectedMilestone.phaseTitle}</span>
            </div>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
              {selectedMilestone.headline}
            </h3>
          </div>

          <span className="font-display font-black text-4xl sm:text-5xl text-amber-500/30">
            {selectedMilestone.year}
          </span>
        </div>

        <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-base sm:text-lg leading-relaxed mb-8 max-w-4xl">
          {selectedMilestone.description}
        </p>

        {/* Milestone Detail Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {selectedMilestone.items.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Areas Tag Cluster */}
        <div className="pt-6 border-t border-white/5 dark:border-white/5 light:border-black/5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-neutral-500 uppercase mr-2">
            Domains Traversed:
          </span>
          {selectedMilestone.areas.map((area) => (
            <span
              key={area}
              className="font-mono text-xs px-3 py-1 rounded-full bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
