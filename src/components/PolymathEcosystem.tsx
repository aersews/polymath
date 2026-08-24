import React, { useState } from 'react';
import { DISCIPLINES } from '../data/portfolioData';
import { Discipline } from '../types';
import { playClickTone, playHoverTone } from '../utils/sound';
import { 
  Sparkles, 
  Layers, 
  Cpu, 
  Code, 
  Palette, 
  FileSearch, 
  Video, 
  Zap, 
  Smartphone, 
  PenTool, 
  Briefcase,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const PolymathEcosystem: React.FC = () => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline>(DISCIPLINES[0]);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Dimensions' },
    { id: 'ai', label: 'Artificial Intelligence' },
    { id: 'engineering', label: 'Engineering & Web' },
    { id: 'design', label: 'Design & Interaction' },
    { id: 'creative', label: 'Content & Visuals' },
    { id: 'core', label: 'Inquiry & Meta' },
  ];

  const filteredDisciplines = activeCategory === 'all' 
    ? DISCIPLINES 
    : DISCIPLINES.filter(d => d.category === activeCategory || (activeCategory === 'core' && (d.category === 'core' || d.category === 'meta')));

  const getIcon = (id: string) => {
    switch (id) {
      case 'ai-eng': return <Cpu className="w-4 h-4" />;
      case 'software': return <Code className="w-4 h-4" />;
      case 'ui-ux': return <Palette className="w-4 h-4" />;
      case 'research': return <FileSearch className="w-4 h-4" />;
      case 'content': return <Video className="w-4 h-4" />;
      case 'automation': return <Zap className="w-4 h-4" />;
      case 'mobile': return <Smartphone className="w-4 h-4" />;
      case 'creative': return <Palette className="w-4 h-4" />;
      case 'writing': return <PenTool className="w-4 h-4" />;
      case 'business': return <Briefcase className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Building with':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Exploring':
        return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
      case 'Experimenting with':
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      case 'Used in projects':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      default:
        return 'bg-neutral-500/15 text-neutral-400 border-neutral-500/30';
    }
  };

  return (
    <section
      id="polymath"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          02 / Interconnected Dimensions
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="mb-12 max-w-3xl">
        <h2
          id="polymath-ecosystem-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          One person, a bunch of different hats.
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
          This isn&apos;t a list of job titles. These are just the different sides of how I work, and they keep bumping into each other in weird, useful ways.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setActiveCategory(cat.id);
              playClickTone();
            }}
            onMouseEnter={() => playHoverTone(500)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === cat.id
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-200/60 text-neutral-400 dark:text-neutral-400 light:text-neutral-700 hover:text-neutral-100 dark:hover:text-neutral-100 light:hover:text-neutral-900 border border-white/5 dark:border-white/5 light:border-black/5'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Ecosystem Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interconnected Discipline Chips / Matrix */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredDisciplines.map((disc) => {
            const isSelected = selectedDiscipline.id === disc.id;
            return (
              <button
                key={disc.id}
                id={`discipline-node-${disc.id}`}
                onClick={() => {
                  setSelectedDiscipline(disc);
                  playClickTone();
                }}
                onMouseEnter={() => playHoverTone(560)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 relative group overflow-hidden border ${
                  isSelected
                    ? 'bg-neutral-900 dark:bg-neutral-900 light:bg-white border-amber-500/60 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30'
                    : 'bg-neutral-900/30 dark:bg-neutral-900/30 light:bg-neutral-100/50 border-white/5 dark:border-white/5 light:border-black/5 hover:border-white/20 dark:hover:border-white/20 light:hover:border-black/20 hover:bg-neutral-900/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                    <span className="p-1.5 rounded-lg bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200 text-amber-400">
                      {getIcon(disc.id)}
                    </span>
                    <span className="font-display font-bold text-sm text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-amber-400 transition-colors">
                      {disc.name}
                    </span>
                  </div>
                </div>

                <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs line-clamp-2 mb-3">
                  {disc.tagline}
                </p>

                <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5 dark:border-white/5 light:border-black/5">
                  <span className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-full border ${getStatusBadgeClass(disc.status)}`}>
                    {disc.status}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isSelected ? 'text-amber-400 translate-x-0.5' : 'text-neutral-600 group-hover:translate-x-0.5'
                  }`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Deep Exploration Panel */}
        <div className="lg:col-span-6">
          <div className="editorial-card p-8 rounded-3xl sticky top-28 bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white backdrop-blur-xl border border-white/10 dark:border-white/10 light:border-black/10 shadow-2xl">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10 dark:border-white/10 light:border-black/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  {getIcon(selectedDiscipline.id)}
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    {selectedDiscipline.name}
                  </h3>
                  <span className="font-mono text-xs text-neutral-400">
                    {selectedDiscipline.tagline}
                  </span>
                </div>
              </div>

              <span className={`font-mono text-xs uppercase px-3 py-1 rounded-full border ${getStatusBadgeClass(selectedDiscipline.status)}`}>
                Status: {selectedDiscipline.status}
              </span>
            </div>

            {/* Description */}
            <div className="space-y-4 mb-6">
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed">
                {selectedDiscipline.description}
              </p>

              {/* Philosophical Perspective */}
              <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/15">
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400 block mb-1">
                  Philosophical Angle
                </span>
                <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs italic leading-relaxed">
                  “{selectedDiscipline.philosophicalNote}”
                </p>
              </div>
            </div>

            {/* Tools & Core Concepts */}
            <div className="mb-6">
              <span className="font-mono text-xs text-neutral-400 block mb-2 uppercase tracking-wider">
                Tools, Frameworks & Concepts Explored:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedDiscipline.toolsAndConcepts.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-xs px-2.5 py-1 rounded-lg bg-neutral-800/80 dark:bg-neutral-800/80 light:bg-neutral-100 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 border border-white/5 dark:border-white/5 light:border-black/5"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Manifestation or Experiment */}
            {selectedDiscipline.featuredExperiment && (
              <div className="p-4 rounded-2xl bg-neutral-950/50 dark:bg-neutral-950/50 light:bg-neutral-100/70 border border-white/5 dark:border-white/5 light:border-black/5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase text-neutral-500 block">
                    Manifested In Real Work
                  </span>
                  <span className="font-display font-semibold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
                    {selectedDiscipline.featuredExperiment}
                  </span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
