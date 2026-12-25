export type QuoteClickSource =
  | 'header'
  | 'header_mobile'
  | 'hero'
  | 'vision_demo'
  | 'service'
  | 'package'
  | 'case_study'
  | 'mobile_bar';

export type WhatsAppClickSource = 'contact_section' | 'mobile_bar';

export type FormSubmitOutcome =
  | 'success'
  | 'http_error'
  | 'network_error'
  | 'not_configured'
  | 'validation_error';

export type DemoStartAction = 'open' | 'camera' | 'sample';

export interface AnalyticsEvents {
  quote_click: { source: QuoteClickSource; topic?: string };
  whatsapp_click: { source: WhatsAppClickSource };
  form_submit: { outcome: FormSubmitOutcome; topic: string };
  demo_start: { action: DemoStartAction };
}

type EventName = keyof AnalyticsEvents;

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> },
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const ANALYTICS_ENDPOINT = import.meta.env.VITE_ANALYTICS_ENDPOINT?.trim() ?? '';

/**
 * Privacy-first event tracker (never includes PII such as names, emails, phones, or messages).
 *
 * - Always emits a DOM CustomEvent (`aersews:track`) on `window` for local inspection/testing.
 * - Forwards to Plausible (`window.plausible`) if loaded.
 * - Forwards to `window.dataLayer` if loaded.
 * - Optionally sends JSON via `sendBeacon` / `fetch` when `VITE_ANALYTICS_ENDPOINT` is configured.
 */
export function trackEvent<K extends EventName>(name: K, props: AnalyticsEvents[K]): void {
  if (typeof window === 'undefined') return;

  const cleanProps: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined) {
      cleanProps[key] = value;
    }
  }

  const payload = {
    name,
    props: cleanProps,
    path: window.location.pathname,
    ts: Date.now(),
  };

  try {
    window.dispatchEvent(new CustomEvent('aersews:track', { detail: payload }));
  } catch {
    // Ignore CustomEvent failures on restricted contexts
  }

  try {
    window.plausible?.(name, { props: cleanProps });
  } catch {
    // Ignore third-party hook errors
  }

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...cleanProps });
    }
  } catch {
    // Ignore dataLayer hook errors
  }

  if (ANALYTICS_ENDPOINT) {
    try {
      const body = JSON.stringify(payload);
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon(ANALYTICS_ENDPOINT, blob);
      } else {
        void fetch(ANALYTICS_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          keepalive: true,
        }).catch(() => {
          // Never block UI on analytics failure
        });
      }
    } catch {
      // Never block UI on analytics failure
    }
  }
}
