/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { PolymathCanvas } from './components/canvas/PolymathCanvas';
import { HeroSection } from './components/HeroSection';
import { PersonalIdentity } from './components/PersonalIdentity';
import { PolymathEcosystem } from './components/PolymathEcosystem';
import { FeaturedProjectLangwizz } from './components/FeaturedProjectLangwizz';
import { ExperimentalLab } from './components/ExperimentalLab';
import { ResearchSection } from './components/ResearchSection';
import { TheInputSection } from './components/TheInputSection';
import { DesignCraftSection } from './components/DesignCraftSection';
import { ThinkingProcess } from './components/ThinkingProcess';
import { CreatorSection } from './components/CreatorSection';
import { TimelineSection } from './components/TimelineSection';
import { WhatsNextSection } from './components/WhatsNextSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Initialize theme from storage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('ck_portfolio_theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('ck_portfolio_theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  // Section observer for dynamic nav highlighting
  useEffect(() => {
    const sectionIds = [
      'hero',
      'manifesto',
      'polymath',
      'langwizz',
      'lab',
      'research',
      'the-input',
      'design-craft',
      'thinking',
      'creator',
      'evolution',
      'whats-next',
      'connect',
    ];

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className={`min-h-screen relative selection:bg-amber-500/20 selection:text-amber-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] text-[#f3f3f6]' : 'bg-[#fbfbfa] text-[#151518]'
    }`}>
      {/* Background Interactive 3D WebGL Polymath Universe */}
      <PolymathCanvas theme={theme} />

      {/* Subtle Desktop Precision Custom Cursor */}
      <CustomCursor />

      {/* Primary Floating Editorial Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      {/* Storytelling Canvas */}
      <main className="relative z-10">
        <HeroSection />
        <PersonalIdentity />
        <PolymathEcosystem />
        <FeaturedProjectLangwizz />
        <ExperimentalLab />
        <ResearchSection />
        <TheInputSection />
        <DesignCraftSection />
        <ThinkingProcess />
        <CreatorSection />
        <TimelineSection />
        <WhatsNextSection />
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <FooterSection />
    </div>
  );
}
