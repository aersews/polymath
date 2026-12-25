import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { SERVICES } from '../content/services';
import { navigate } from '../lib/router';
import { Reveal } from './Reveal';

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-[var(--line)] py-16 md:py-24">
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
              Services
            </p>
            <h2 className="type-h2 max-w-[20ch]">What I can build for you</h2>
          </div>
          <p className="text-sm text-[var(--ink-secondary)]">
            {PROFILE.pricingNote}.
          </p>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {service.index}
                </p>
                <h3 className="type-h3 mt-1">{service.title}</h3>
                <p className="mt-2 text-xs text-[var(--ink-muted)] tabular-nums">
                  Typical timeline: {service.timeline}
                </p>
              </div>

              <div className="space-y-3 md:col-span-5">
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink)]">For: </span>
                  {service.whoItIsFor}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink)]">Deliverables: </span>
                  {service.whatYouGet}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-3 md:col-span-3 md:items-end md:text-right">
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  <span className="font-medium text-[var(--ink-secondary)]">Proof: </span>
                  {service.proof}
                </p>
                {service.proofSlug ? (
                  <a
                    href={`/work/${service.proofSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/work/${service.proofSlug}`);
                    }}
                    className="link-underline inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] whitespace-nowrap"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : service.proofHref ? (
                  <a
                    href={service.proofHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] whitespace-nowrap"
                  >
                    <span>See live link</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
