import { lazy, Suspense, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { VISION_DEMO_CONFIG } from '../content/visionDemo';
import { trackEvent } from '../lib/analytics';
import { ViewfinderCorners } from './ViewfinderCorners';

const ObjectDetectionRunner = lazy(() => import('./vision/ObjectDetectionRunner'));

interface VisionDemoSectionProps {
  onGetQuote: (topic: string) => void;
}

export function VisionDemoSection({ onGetQuote }: VisionDemoSectionProps) {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="demo"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[60ch]">
          <h2 className="type-h2">{VISION_DEMO_CONFIG.heading}</h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {VISION_DEMO_CONFIG.intro}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--blue)]" aria-hidden="true" />
            <span>{VISION_DEMO_CONFIG.privacyNote}</span>
          </p>
        </div>

        <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-8">
          {started ? (
            <Suspense
              fallback={
                <div className="py-12 text-center text-sm text-[var(--ink-muted)]">
                  Preparing on-device detector...
                </div>
              }
            >
              <ObjectDetectionRunner sectionRef={sectionRef} />
            </Suspense>
          ) : (
            <div className="vf-frame vf-interactive flex flex-col items-start justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] p-5 sm:flex-row sm:items-center sm:p-10">
              <ViewfinderCorners />
              <div className="relative max-w-[50ch]">
                <p className="font-display text-xl font-bold text-[var(--ink)]">
                  On-device object detection
                </p>
                <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                  Runs EfficientDet-Lite locally in your browser with optional English or Hindi spoken labels and live captions. {VISION_DEMO_CONFIG.privacyDetail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackEvent('demo_start', { action: 'open' });
                  setStarted(true);
                }}
                className="btn-primary relative"
              >
                <span>{VISION_DEMO_CONFIG.tryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Closing conversion strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center">
          <p className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
            {VISION_DEMO_CONFIG.closingHeading}
          </p>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onGetQuote(VISION_DEMO_CONFIG.enquiryTopic);
            }}
            className="btn-primary"
          >
            <span>{VISION_DEMO_CONFIG.closingCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
