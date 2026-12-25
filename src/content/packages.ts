import type { PackageItem } from './types';

/**
 * Packages read startingPrice from this file.
 * Leave startingPrice empty or undefined to display "Quoted to your scope".
 */
export const PACKAGES: readonly PackageItem[] = [
  {
    id: 'website',
    name: 'Website',
    summary: 'For small businesses, founders and creators who need a clear site that brings enquiries.',
    included: [
      'Responsive pages built for phones and desktop',
      'Clear copy structure and contact or enquiry form',
      'Technical SEO setup and fast page loading',
      'Deployment to your own hosting account',
      'Two revision rounds included',
    ],
    startingPrice: undefined,
    enquiryTopic: 'Website or store',
  },
  {
    id: 'app',
    name: 'App',
    summary: 'For startups and teams turning an idea into a working Android or web product.',
    included: [
      'Flutter, Android (Kotlin/Compose), or React/Next.js build',
      'Backend API, auth and database setup when needed',
      'Regular progress builds you can test on real devices',
      'Source code and documentation handed over',
      'Two revision rounds included',
    ],
    startingPrice: undefined,
    enquiryTopic: 'App (Android / web)',
  },
  {
    id: 'ai-tool',
    name: 'AI tool',
    summary: 'For teams automating inspection, sorting, document work or custom model workflows.',
    included: [
      'Computer vision, ML prototype or LLM integration',
      'Clear evaluation report showing real limits and results',
      'Model export or API wrapper (TFLite, ONNX, or Python)',
      'Workflow integration and setup notes',
      'Two revision rounds included',
    ],
    startingPrice: undefined,
    enquiryTopic: 'AI tool or automation',
  },
];
