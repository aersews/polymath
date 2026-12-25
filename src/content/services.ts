import type { ServiceItem } from './types';

/**
 * Services ranked by strength of verifiable proof (max 5).
 * No prices shown per preference — fixed-scope packages, quote within 24 hours.
 */
export const SERVICES: readonly ServiceItem[] = [
  {
    index: '01',
    title: 'Mobile and web apps',
    whoItIsFor: 'Startups, founders and institutions building a working product or MVP.',
    whatYouGet:
      'Cross-platform Flutter apps, native Android (Kotlin/Compose) utilities, or React/Next.js web apps backed by Node.js, Express and MongoDB or Firebase.',
    timeline: '3–8 weeks (depends on scope)',
    proof: 'Langwizz (Flutter + Node.js/MongoDB), Startup Junction, Digital Detox (23 tests)',
    proofSlug: 'langwizz',
  },
  {
    index: '02',
    title: 'AI and automation',
    whoItIsFor: 'Businesses, labs and startups adding computer vision, ML or workflow automation.',
    whatYouGet:
      'Applied ML/computer vision prototypes, on-device model export (TFLite/ONNX), LLM integrations, document indexing, and Python automation scripts.',
    timeline: '2–6 weeks (depends on data readiness)',
    proof: 'SeeBetter prototype (n=732 internal test), Drishti Mitra, ResearchLab AI (135 tests), crack detection research',
    proofSlug: 'seebetter',
  },
  {
    index: '03',
    title: 'Websites, online stores and SEO',
    whoItIsFor: 'Small businesses, colleges and creators who need a fast, search-ready web presence.',
    whatYouGet:
      'Responsive WordPress or custom React/Next.js websites, landing pages, storefronts, technical SEO, and performance cleanup for Indian 4G networks.',
    timeline: '1–3 weeks',
    proof: 'About 7 websites built since 2021, krcpictures.com (peaked at ~90,000 monthly visitors, self-reported), Buying Prompts marketplace',
    proofHref: 'https://krcpictures.com',
  },
  {
    index: '04',
    title: 'UI/UX and brand design',
    whoItIsFor: 'Founders who want clean interfaces, prototypes or launch visuals before development.',
    whatYouGet:
      'Figma wireframes and interface systems, responsive layouts, logos, product graphics and ebook layouts designed for clarity.',
    timeline: '1–2 weeks',
    proof: 'HeySup UI, e-commerce UI, FocusHub UI (Figma and frontend builds)',
  },
  {
    index: '05',
    title: 'Video and YouTube editing',
    whoItIsFor: 'Creators, educators and startups publishing tutorials, demos or product explainers.',
    whatYouGet:
      'Clean edits, pacing, captions, thumbnails and channel visuals built to hold viewer attention without clutter.',
    timeline: '3–7 days per video',
    proof: 'KRC Pictures channel (40,000+ subscribers, self-reported) and @aiwithaersews',
    proofHref: 'https://youtube.com/@aiwithaersews',
  },
];
