import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';
import { playClickTone, playHoverTone } from '../utils/sound';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playClickTone();
  };

  return (
    <footer className="relative py-12 px-6 md:px-12 border-t border-white/5 dark:border-white/5 light:border-black/5 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-display font-bold text-sm text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
            {PERSONAL_INFO.name}
          </span>
          <span className="font-mono text-xs text-neutral-500">
            {PERSONAL_INFO.domain} · {PERSONAL_INFO.handle}
          </span>
        </div>

        <div className="text-center font-mono text-xs text-neutral-500">
          Crafted with deliberate restraint. Not a single card or line of AI slop.
        </div>

        <button
          onClick={scrollToTop}
          id="footer-back-to-top"
          onMouseEnter={() => playHoverTone(600)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 dark:bg-neutral-900 light:bg-white text-neutral-400 hover:text-amber-400 border border-white/5 text-xs font-mono transition-all"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
