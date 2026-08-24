import React, { useState } from 'react';
import { playClickTone, playHoverTone } from '../utils/sound';
import { Palette, Eye, Layout, Film, Sparkles, Wand2, Layers, Sliders } from 'lucide-react';

export const DesignCraftSection: React.FC = () => {
  const [activeCraft, setActiveCraft] = useState<number>(0);

  const creativeDisciplines = [
    {
      title: 'UI/UX & Design Systems',
      role: 'Figma, Visual Hierarchy & Micro-Interactions',
      description: 'Designing intuitive, high-density interfaces like FocusHub and HeySup with strict spatial grids, responsive token scales, and natural micro-feedback.',
      historyTag: 'HeySup & FocusHub UI',
      icon: <Layout className="w-5 h-5" />
    },
    {
      title: 'Visual Arts & Photo Manipulation',
      role: 'Photoshop, Compositing & Light Dynamics',
      description: 'Rooted in 200+ detailed photo editing works created in 2017. Gained deep intuition for contrast ratios, color grading, visual anchors, and optical weight.',
      historyTag: '200+ Works in 2017',
      icon: <Palette className="w-5 h-5" />
    },
    {
      title: 'Temporal Storytelling & Video Editing',
      role: 'Premiere Pro, DaVinci & Motion Cadence',
      description: 'Producing and editing technical video essays and YouTube explainers since 2019. Understanding how temporal pacing keeps viewers cognitively engaged.',
      historyTag: 'Since 2019 (Er ChanTech & @aiwithaersews)',
      icon: <Film className="w-5 h-5" />
    },
    {
      title: 'Brand Identity & Product Systems',
      role: 'Vector Identity, Typography & Digital Storefronts',
      description: 'Creating complete visual ecosystems from scratch — including KRC Pictures logo systems, balugacreations Etsy assets, and digital publication covers.',
      historyTag: 'KRC Pictures & Storefronts',
      icon: <Layers className="w-5 h-5" />
    }
  ];

  return (
    <section
      id="design-craft"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          07 / Creative & Visual Craft
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="mb-12 max-w-3xl">
        <span className="font-mono text-xs text-amber-400 uppercase tracking-widest block mb-2">
          Beyond The Terminal
        </span>
        <h2
          id="design-craft-heading"
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight mb-4"
        >
          CODE IS ONLY ONE OF THE WAYS I CREATE.
        </h2>
        <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
          Before writing software, I trained my eyes on light, shadow, and frame pacing. True polymathic engineering combines structural algorithmic stability with refined visual sensibility.
        </p>
      </div>

      {/* Grid of Creative Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {creativeDisciplines.map((craft, idx) => {
          const isSelected = activeCraft === idx;
          return (
            <div
              key={craft.title}
              onClick={() => {
                setActiveCraft(idx);
                playClickTone();
              }}
              onMouseEnter={() => playHoverTone(510)}
              className={`editorial-card p-8 rounded-3xl cursor-pointer transition-all duration-300 ${
                isSelected
                  ? 'border-amber-500/60 bg-neutral-900 dark:bg-neutral-900 light:bg-white shadow-xl ring-1 ring-amber-500/30'
                  : 'hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {craft.icon}
                </div>
                <span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  {craft.historyTag}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-1">
                {craft.title}
              </h3>
              <span className="font-mono text-xs text-neutral-400 block mb-4">
                {craft.role}
              </span>

              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed">
                {craft.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
