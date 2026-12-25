import { MessageCircle } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { trackEvent } from '../lib/analytics';

interface MobileBottomBarProps {
  onGetQuote: () => void;
}

/**
 * Mobile-only sticky bottom bar (56px + safe-area inset).
 * Keeps Get a quote (yellow, ink text) and WhatsApp immediately reachable.
 */
export function MobileBottomBar({ onGetQuote }: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--surface)]/95 px-4 py-2 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-[480px] grid-cols-2 gap-3">
        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            onGetQuote();
          }}
          className="btn-primary !min-h-[44px] !w-full !px-3 !text-sm"
        >
          {PROFILE.hero.primaryCta}
        </a>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: 'mobile_bar' })}
          className="btn-secondary !min-h-[44px] !w-full !px-3 !text-sm"
        >
          <MessageCircle className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
