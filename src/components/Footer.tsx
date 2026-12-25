import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../content/profile';
import type { Theme } from '../lib/theme';

interface FooterProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const visibleLinks = PROFILE.links.filter((link) => Boolean(link.href?.trim()));

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] pb-mobile-bar">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-base font-bold text-[var(--ink)]">
            {PROFILE.name}
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline text-[var(--ink-secondary)] hover:text-[var(--blue)] transition-colors"
            >
              {PROFILE.email}
            </a>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE.location}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--ink-secondary)]">
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="link-underline hover:text-[var(--blue)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--blue)] transition-colors whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-1 px-5 py-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            &copy; {currentYear} {PROFILE.name} ({PROFILE.domain})
          </span>
          <span>Remote across India and worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
