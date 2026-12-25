import { PROFILE } from '../content/profile';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[54ch]">
          <h2 className="type-h2">How it works</h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.howItWorks.map((item) => (
            <li key={item.step} className="space-y-3">
              <span className="tabular-nums font-display text-2xl font-bold text-[var(--blue)]">
                {item.step}.
              </span>
              <h3 className="font-display text-xl font-semibold leading-snug text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="max-w-[34ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
