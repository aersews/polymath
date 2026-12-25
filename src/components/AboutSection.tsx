import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { ViewfinderCorners } from './ViewfinderCorners';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  const visibleLinks = PROFILE.links.filter((link) => Boolean(link.href?.trim()));

  return (
    <section
      id="about"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-4">
          <div className="vf-frame vf-interactive max-w-[360px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)]">
            <ViewfinderCorners />
            {!imgError ? (
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/chandan-400.webp 400w, /images/chandan-480.webp 480w, /images/chandan-640.webp 640w, /images/chandan-800.webp 800w"
                  sizes="(max-width: 640px) 90vw, 360px"
                />
                <img
                  src="/images/chandan-800.jpg"
                  alt={PROFILE.about.portraitAlt}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-square w-full object-cover object-top"
                />
              </picture>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center p-6 text-center text-sm text-[var(--ink-muted)]">
                Portrait of {PROFILE.name}
              </div>
            )}
          </div>
        </div>

        <div className="max-w-[60ch] lg:col-span-8">
          <h2 className="type-h2">{PROFILE.about.heading}</h2>

          <p className="mt-5 text-lg leading-relaxed text-[var(--ink)]">
            {PROFILE.about.bio}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.about.detail}
          </p>

          {visibleLinks.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-6">
              {visibleLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="link-underline inline-flex items-center gap-1 text-[15px] font-semibold text-[var(--blue)] hover:text-[var(--blue-hover)] transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  {link.external && (
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
