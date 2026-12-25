import { ArrowRight } from 'lucide-react';
import { PACKAGES } from '../content/packages';

interface PackagesSectionProps {
  onSelectPackage: (topic: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const hasAnyPrice = PACKAGES.some((pkg) => Boolean(pkg.startingPrice?.trim()));
  if (!hasAnyPrice) {
    return null;
  }

  return (
    <section
      id="packages"
      className="border-b border-[var(--line)] bg-[var(--surface)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[58ch]">
          <h2 className="type-h2">Packages</h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)] sm:text-lg">
            Clear fixed-scope work. Final pricing is confirmed in writing after you share what you need.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {PACKAGES.map((pkg) => {
            const priceText = pkg.startingPrice?.trim() || 'Quoted to your scope';

            return (
              <div
                key={pkg.id}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="type-h3">{pkg.name}</h3>
                  <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {pkg.summary}
                  </p>
                </div>

                <ul className="space-y-2 text-[15px] leading-relaxed text-[var(--ink-secondary)] lg:col-span-5">
                  {pkg.included.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--blue)]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end lg:text-right">
                  <p className="tabular-nums font-display text-xl font-bold text-[var(--ink)]">
                    {priceText}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.enquiryTopic)}
                    className="link-underline inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>Ask about {pkg.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
