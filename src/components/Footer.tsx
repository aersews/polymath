import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../content/profile';
import type { Theme } from '../lib/theme';

interface FooterProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[var(--ink)]">
            {PROFILE.name}
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              {PROFILE.email}
            </a>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--ink-secondary)]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.youtubeCurrent}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            YouTube
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            &copy; {currentYear} {PROFILE.name} ({PROFILE.domain})
          </span>
          <span>Built by me.</span>
        </div>
      </div>
    </footer>
  );
}
