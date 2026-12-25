import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../content/profile';
import type { QuoteClickSource } from '../lib/analytics';
import { navigate } from '../lib/router';

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
] as const;

interface HeaderProps {
  onGetQuote: (source?: QuoteClickSource) => void;
}

export function Header({ onGetQuote }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    navigate(href);
  };

  const handleQuoteClick = (
    event: MouseEvent<HTMLAnchorElement>,
    source: QuoteClickSource,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onGetQuote(source);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-8 px-5 sm:px-8 md:h-[68px]">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="link-underline text-[15px] font-medium text-[var(--ink-secondary)] hover:text-[var(--blue)] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu button below md) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => handleQuoteClick(e, 'header')}
            className="hidden sm:inline-flex btn-primary !min-h-[40px] !px-4 !text-sm"
          >
            {PROFILE.hero.primaryCta}
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--blue)] transition-colors md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[var(--line)] bg-[var(--bg)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center border-b border-[var(--line)] text-base font-medium text-[var(--ink)] hover:text-[var(--blue)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={(e) => handleQuoteClick(e, 'header_mobile')}
              className="btn-primary mt-4 w-full"
            >
              {PROFILE.hero.primaryCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
