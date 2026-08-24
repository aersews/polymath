import React, { useState } from 'react';
import { KNOWLEDGE_INPUTS } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { 
  Headphones, 
  BookOpen, 
  Layers, 
  PlaySquare, 
  FileText, 
  Cpu, 
  Film,
  Sparkles,
  Info
} from 'lucide-react';

export const TheInputSection: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState(KNOWLEDGE_INPUTS[0]);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'PlaySquare': return <PlaySquare className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Film': return <Film className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="the-input"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          06 / The Cognitive Foundation
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-3xl">
          <h2
            id="the-input-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-3"
          >
            THE INPUT: EVIDENCE OF CURIOSITY
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
            Everything I build begins with something I consumed. High-output creation is the natural byproduct of high-density, deliberate intellectual ingestion.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 p-3 rounded-2xl bg-neutral-900/50 dark:bg-neutral-900/50 light:bg-neutral-200/80 border border-white/5 font-mono text-xs text-neutral-400">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Documented historical learning inputs</span>
        </div>
      </div>

      {/* Grid of Knowledge Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {KNOWLEDGE_INPUTS.map((item) => {
          const isSelected = selectedMetric.category === item.category;
          return (
            <div
              key={item.category}
              id={`input-card-${item.category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => {
                setSelectedMetric(item);
                playClickTone();
              }}
              onMouseEnter={() => playHoverTone(530)}
              className={`editorial-card p-6 rounded-3xl cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-amber-500/60 bg-neutral-900 dark:bg-neutral-900 light:bg-white shadow-lg ring-1 ring-amber-500/30'
                  : 'hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {getIcon(item.iconName)}
                </div>
                <span className="font-display font-black text-2xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                  {item.count}
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-1">
                {item.category}
              </h3>
              <span className="font-mono text-xs text-amber-400/90 block mb-3">
                {item.label}
              </span>

              <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Expanded Focus Details */}
      <div className="editorial-card p-8 rounded-3xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-white border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10 dark:border-white/10 light:border-black/10">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
              {getIcon(selectedMetric.iconName)}
            </span>
            <div>
              <h4 className="font-display font-bold text-xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                {selectedMetric.category}: {selectedMetric.count}
              </h4>
              <span className="font-mono text-xs text-neutral-400">
                {selectedMetric.label}
              </span>
            </div>
          </div>

          <span className="font-mono text-xs text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Cognitive Stream Focus
          </span>
        </div>

        <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed mb-6">
          {selectedMetric.description}
        </p>

        <div>
          <span className="font-mono text-xs text-neutral-400 block mb-2 uppercase tracking-wider">
            Sample Domains & Mental Models Ingested:
          </span>
          <div className="flex flex-wrap gap-2">
            {selectedMetric.sampleTopics.map((topic) => (
              <span
                key={topic}
                className="font-mono text-xs px-3 py-1 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 border border-white/5 dark:border-white/5 light:border-black/5"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
