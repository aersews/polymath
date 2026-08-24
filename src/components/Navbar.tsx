import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickTone, toggleAudioMute, getAudioMuteState, playHoverTone } from '../utils/sound';
import { Volume2, VolumeX, Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsAudioMuted(getAudioMuteState());

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const muted = toggleAudioMute();
    setIsAudioMuted(muted);
  };

  const navLinks = [
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Polymath', href: '#polymath' },
    { label: 'Langwizz', href: '#langwizz' },
    { label: 'Lab & Archive', href: '#lab' },
    { label: 'Research', href: '#research' },
    { label: 'The Input', href: '#the-input' },
    { label: 'Thinking', href: '#thinking' },
    { label: 'Evolution', href: '#evolution' },
    { label: 'Connect', href: '#connect' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'py-3.5 bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-50/85 backdrop-blur-xl border-b border-white/5 dark:border-white/5 light:border-black/5 shadow-lg shadow-black/5'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#"
            id="nav-brand-logo"
            onClick={() => playClickTone()}
            onMouseEnter={() => playHoverTone(600)}
            className="group flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full border border-amber-500/40 flex items-center justify-center bg-amber-500/10 group-hover:border-amber-400 group-hover:bg-amber-500/20 transition-all duration-300">
              <span className="font-display font-bold text-xs tracking-tighter text-amber-400">CK</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-sm tracking-wide text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-amber-400 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-neutral-400 dark:text-neutral-400 light:text-neutral-500">
                {PERSONAL_INFO.domain}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-200/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/5 dark:border-white/5 light:border-black/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  id={`nav-link-${link.label.toLowerCase()}`}
                  onClick={() => playClickTone()}
                  onMouseEnter={() => playHoverTone(480)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-neutral-800 dark:bg-neutral-800 light:bg-white text-amber-400 shadow-sm'
                      : 'text-neutral-400 dark:text-neutral-400 light:text-neutral-600 hover:text-neutral-100 dark:hover:text-neutral-100 light:hover:text-neutral-900 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Utility Controls (Sound, Theme, CTA) */}
          <div className="flex items-center gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                handleSoundToggle();
                playClickTone();
              }}
              id="nav-audio-toggle"
              aria-label="Toggle subtle tactile audio feedback"
              title={isAudioMuted ? 'Turn on subtle audio feedback' : 'Mute audio feedback'}
              className="w-8 h-8 rounded-full border border-white/10 dark:border-white/10 light:border-black/10 flex items-center justify-center text-neutral-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
            >
              {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => {
                onToggleTheme();
                playClickTone();
              }}
              id="nav-theme-toggle"
              aria-label="Toggle dark/light theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-full border border-white/10 dark:border-white/10 light:border-black/10 flex items-center justify-center text-neutral-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Talk / Connect quick link */}
            <a
              href="#connect"
              id="nav-connect-button"
              onClick={() => playClickTone()}
              onMouseEnter={() => playHoverTone(540)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 dark:bg-amber-500/10 light:bg-amber-500/15 border border-amber-500/30 text-amber-400 dark:text-amber-400 light:text-amber-700 text-xs font-semibold hover:bg-amber-500 hover:text-neutral-950 transition-all duration-300"
            >
              <span>Explore Together</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                playClickTone();
              }}
              id="nav-mobile-menu-toggle"
              aria-label="Open mobile navigation menu"
              className="lg:hidden w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-300 hover:text-amber-400"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-neutral-950/95 dark:bg-neutral-950/95 light:bg-neutral-50/95 backdrop-blur-2xl lg:hidden flex flex-col justify-center px-8 py-12 transition-all">
          <div className="flex flex-col space-y-4">
            <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
              The Polymath Universe
            </span>
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                id={`mobile-nav-${link.label.toLowerCase()}`}
                onClick={() => {
                  setMobileMenuOpen(false);
                  playClickTone();
                }}
                className="font-display text-2xl font-semibold text-neutral-200 dark:text-neutral-200 light:text-neutral-800 hover:text-amber-400 transition-colors flex items-center justify-between border-b border-white/5 dark:border-white/5 light:border-black/5 pb-2"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-neutral-500">0{idx + 1}</span>
              </a>
            ))}
            <div className="pt-6">
              <a
                href="#connect"
                onClick={() => {
                  setMobileMenuOpen(false);
                  playClickTone();
                }}
                className="inline-flex w-full items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-neutral-950 font-semibold text-sm"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
