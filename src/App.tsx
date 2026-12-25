import { lazy, Suspense, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { CredentialsSection } from './components/CredentialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { getCaseStudyBySlug } from './content/projects';
import { PROFILE } from './content/profile';
import { applyTheme, getInitialTheme, type Theme } from './lib/theme';
import { useRoute } from './lib/router';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage })),
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);

const HOME_TITLE = 'Chandan Kumar — App, AI & Web Developer | aersews.in';
const HOME_DESCRIPTION =
  'I build apps, AI tools and websites for founders and businesses in India and worldwide. Fast, tested and explained in plain language.';

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const route = useRoute();

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Keep per-route <title> and meta description in sync during client navigation
  useEffect(() => {
    let title = HOME_TITLE;
    let description = HOME_DESCRIPTION;

    if (route.kind === 'project') {
      const study = getCaseStudyBySlug(route.slug);
      if (study) {
        title = study.seoTitle;
        description = study.seoDescription;
      } else {
        title = `Page not found | ${PROFILE.domain}`;
        description = HOME_DESCRIPTION;
      }
    } else if (route.kind === 'not-found') {
      title = `Page not found | ${PROFILE.domain}`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [route]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderMain = () => {
    if (route.kind === 'home') {
      return (
        <>
          <Hero />
          <ProofStrip />
          <ServicesSection />
          <WorkSection />
          <ProcessSection />
          <AboutSection />
          <CredentialsSection />
          <FaqSection />
          <ContactSection />
        </>
      );
    }

    if (route.kind === 'project') {
      const study = getCaseStudyBySlug(route.slug);
      if (study) {
        return (
          <Suspense
            fallback={
              <div className="mx-auto max-w-[960px] px-5 py-20 text-sm text-[var(--ink-muted)] sm:px-8">
                Loading case study...
              </div>
            }
          >
            <CaseStudyPage study={study} />
          </Suspense>
        );
      }
    }

    return (
      <Suspense
        fallback={
          <div className="mx-auto max-w-[720px] px-5 py-20 text-sm text-[var(--ink-muted)] sm:px-8">
            Loading...
          </div>
        }
      >
        <NotFoundPage />
      </Suspense>
    );
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main" className="flex-1">
        {renderMain()}
      </main>

      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
