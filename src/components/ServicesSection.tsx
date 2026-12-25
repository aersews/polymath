import { ALSO_OFFERED, SERVICES, SERVICES_HEADING } from '../content/services';

export function ServicesSection() {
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
              <p className="max-w-[52ch] text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-5">
                {service.description}
              </p>
              <p className="text-sm text-[var(--ink-muted)] md:col-span-3 md:text-right">
                {service.tools}
              </p>
            </div>
          ))}
        </div>

        <p
          id="service-design"
          className="scroll-mt-24 mt-2 border-t border-[var(--line)] pt-6 text-base text-[var(--ink-secondary)]"
        >
          {ALSO_OFFERED}
        </p>
      </div>
    </section>
  );
}
