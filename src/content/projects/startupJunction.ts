import type { CaseStudy } from '../types';

export const startupJunction: CaseStudy = {
  slug: 'startup-junction',
  index: '01',
  title: 'Startup Junction',
  subtitle: 'Web platform connecting engineering students with startup ideas and founders',
  category: 'Web App & Full-Stack',
  year: '2026',
  status: 'Live web app',
  statusTag: 'Live web app',
  statusDetail: 'Live at startup-junction.in · student platform',
  benefitLine: 'Helps engineering students explore startup opportunities, share ideas, and find early collaborators.',
  liveUrl: 'https://startup-junction.in',
  role: 'Creator & Full-Stack Developer',
  stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Gemini API'],
  summary:
    'A focused web platform helping engineering students explore startup opportunities, share ideas, and find early collaborators.',
  problem:
    'Engineering students outside metro startup hubs often lack one straightforward place to discover startup opportunities, share early ideas, and connect with peers who want to build.',
  whatIBuilt: [
    'Responsive React, TypeScript, and Vite web application deployed at startup-junction.in.',
    'Firebase integration for authentication and cloud data persistence.',
    'Gemini API integration supporting structured idea workflows.',
    'Clean architecture kept fast for mobile browsers and campus networks.',
  ],
  metrics: [
    { label: 'Frontend', value: 'React + TypeScript', note: 'Vite build' },
    { label: 'Backend services', value: 'Firebase', note: 'Auth and data' },
    { label: 'AI integration', value: 'Gemini API', note: 'Idea workflow support' },
    { label: 'Status', value: 'Live site', note: 'startup-junction.in' },
  ],
  limitation:
    'Early student platform with no revenue, paying clients, or public user counts claimed. A larger Next.js + Supabase rewrite (sarvasya) is private and currently at Phase 0.',
  links: [
    {
      label: 'Visit startup-junction.in',
      href: 'https://startup-junction.in',
      external: true,
    },
    {
      label: 'GitHub profile (aersews)',
      href: 'https://github.com/aersews',
      external: true,
    },
  ],
  coverMotif: 'layers',
  coverCaption: 'Startup Junction — screenshot coming soon',
  seoTitle: 'Startup Junction Case Study — React & Firebase Web App | Chandan Kumar',
  seoDescription:
    'Web platform built with React, TypeScript, Vite, Firebase and Gemini API for engineering students exploring startups, ideas and collaborators.',
};
