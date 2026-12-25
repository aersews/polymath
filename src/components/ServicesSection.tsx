import { ArrowRight } from 'lucide-react';
import {
  ALSO_OFFERED,
  ALSO_OFFERED_TOPIC,
  SERVICES,
  SERVICES_HEADING,
} from '../content/services';

interface ServicesSectionProps {
  onAskAboutService: (topic: string) => void;
}

export function ServicesSection({ onAskAboutService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[54ch]">
          <h2 className="type-h2">{SERVICES_HEADING}</h2>
        </div>

        <div className="mt-10 divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              className="scroll-mt-24 grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <h3 className="type-h3 md:col-span-4">{service.title}</h3>
              <div className="md:col-span-5">
                <p className="max-w-[52ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                  {service.description}
                </p>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onAskAboutService(service.enquiryTopic);
                  }}
                  className="link-underline mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors"
                >
                  <span>Ask about this</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="text-sm text-[var(--ink-muted)] md:col-span-3 md:text-right">
                {service.tools}
              </p>
            </div>
          ))}
        </div>

        <div
          id="service-design"
          className="scroll-mt-24 mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[var(--line)] pt-6"
        >
          <p className="text-base text-[var(--ink-secondary)]">{ALSO_OFFERED}</p>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onAskAboutService(ALSO_OFFERED_TOPIC);
            }}
            className="link-underline inline-flex min-h-[36px] items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors"
          >
            <span>Ask about this</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
