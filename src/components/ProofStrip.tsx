import { useEffect, useRef, useState } from 'react';
import { PROOF_STRIP } from '../content/credentials';
import { navigate } from '../lib/router';

function CountUpValue({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const spanRef = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (target === null) return;
    const el = spanRef.current;
    if (
      !el ||
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const durationMs = 520;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(`${Math.round(target * eased)}${suffix}`);
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, suffix, value]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {display}
    </span>
  );
}

export function ProofStrip() {
  return (
    <section
      aria-label="Selected verifiable proof"
      className="border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-[1160px] px-5 py-8 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {PROOF_STRIP.map((item) => {
            const content = (
              <>
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[var(--ink)] tabular-nums group-hover:text-[var(--accent)] transition-colors">
                  <CountUpValue value={item.value} />
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </>
            );

            if (!item.href) {
              return <div key={item.label}>{content}</div>;
            }

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus-visible:outline-offset-4"
                >
                  {content}
                </a>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href!.startsWith('#') ? `/${item.href}` : item.href!);
                }}
                className="group block focus-visible:outline-offset-4"
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
