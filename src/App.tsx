import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Hero } from './components/Hero';
import { ProofStrip } from './components/ProofStrip';
import { WorkSection } from './components/WorkSection';
import { VisionDemoSection } from './components/VisionDemoSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { PackagesSection } from './components/PackagesSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { getCaseStudyBySlug } from './content/projects';
import { PROFILE } from './content/profile';
import { trackEvent, type QuoteClickSource } from './lib/analytics';
import { applyTheme, getInitialTheme, type Theme } from './lib/theme';
import { navigate, useRoute } from './lib/router';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage })),
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);

const HOME_TITLE = 'Chandan Kumar — App, AI & Web Developer | aersews.in';
const HOME_DESCRIPTION =
  'I build apps, AI tools and websites for founders and businesses. Tell me what you need and get a fixed-scope quote within 24 hours.';

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedTopic, setSelectedTopic] = useState<string>(PROFILE.enquiryTopics[0]);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const pendingFocusRef = useRef(false);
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
      }
    } else if (route.kind === 'not-found') {
      title = `Page not found | ${PROFILE.domain}`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    if (route.kind === 'home' && pendingFocusRef.current) {
      pendingFocusRef.current = false;
      window.setTimeout(() => {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
          });
        }
        nameInputRef.current?.focus({ preventScroll: true });
      }, 60);
    }
  }, [route]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToEnquiry = (topic?: string, source: QuoteClickSource = 'hero') => {
    trackEvent('quote_click', { source, topic });
    if (topic) {
      setSelectedTopic(topic);
    }
    if (route.kind !== 'home') {
      pendingFocusRef.current = true;
      navigate('/#contact');
      return;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 180);
  };

  const renderMain = () => {
    if (route.kind === 'home') {
      return (
        <>
          <Hero theme={theme} onGetQuote={() => scrollToEnquiry(undefined, 'hero')} />
          <ProofStrip />
          <WorkSection />
          <VisionDemoSection onGetQuote={(topic) => scrollToEnquiry(topic, 'vision_demo')} />
          <ServicesSection onAskAboutService={(topic) => scrollToEnquiry(topic, 'service')} />
          <ProcessSection />
          <PackagesSection onSelectPackage={(topic) => scrollToEnquiry(topic, 'package')} />
          <AboutSection />
          <FaqSection />
          <ContactSection
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
            nameInputRef={nameInputRef}
          />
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
            <CaseStudyPage
              study={study}
              onGetQuote={(topic) => scrollToEnquiry(topic, 'case_study')}
            />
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
    <div id="top" className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header onGetQuote={(source = 'header') => scrollToEnquiry(undefined, source)} />

      <main id="main" className="flex-1">
        {renderMain()}
      </main>

      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
      <MobileBottomBar onGetQuote={() => scrollToEnquiry(undefined, 'mobile_bar')} />
    </div>
  );
}
