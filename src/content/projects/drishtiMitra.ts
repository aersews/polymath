import type { CaseStudy } from '../types';

export const drishtiMitra: CaseStudy = {
  slug: 'drishti-mitra',
  index: '01',
  title: 'Drishti Mitra',
  subtitle: 'Offline, voice-first assistive Android app for blind and low-vision users',
  category: 'Mobile & On-Device AI',
  year: '2026',
  status: 'Prototype',
  statusDetail: 'Working Android prototype · Startup Bihar final round (30 Nov 2026)',
  role: 'Co-founder & Android / On-Device ML Developer',
  stack: [
    'Kotlin',
    'Jetpack Compose',
    'CameraX',
    'EfficientDet-Lite2',
    'YOLO26n (optional)',
    'On-device OCR',
    'Face recognition',
    'TFLite',
  ],
  summary:
    'Helps blind and low-vision users understand surroundings, read printed text, and recognise familiar faces offline with Hindi and English voice feedback.',
  problem:
    'Many assistive vision apps rely on steady mobile data or cloud subscriptions, making them slow or unusable indoors, in rural areas, or on low-cost Android phones. Users also need clear Hindi and English speech output rather than cluttered visual screens.',
  whatIBuilt: [
    'Voice-first Android camera pipeline built with Kotlin, Jetpack Compose, and CameraX.',
    'Offline object detection using EfficientDet-Lite2 as default (with YOLO26n available as an optional detector).',
    'On-device OCR, face recognition, and scene description running without an internet connection.',
    'Bilingual Hindi and English speech feedback (screen readout showed ~6.2 FPS, 4 ms as displayed, Hindi at 1.0x speech, Offline).',
    'Own field checks across 5 Android phones and 10 locations; works best in low-density environments for detecting people, doors, tables, books, and laptops.',
  ],
  metrics: [
    { label: 'Own field check', value: '5 phones / 10 locations', note: 'Best in low-density scenes' },
    { label: 'Connectivity', value: '100% offline', note: 'No cloud dependency' },
    { label: 'Languages', value: 'Hindi & English', note: 'Voice-first output' },
    { label: 'Observed display', value: '~6.2 FPS', note: 'Shown on app screen during check' },
  ],
  recognition:
    'Reached the Startup Bihar final round (pitch to expert panel, 30 November 2026; seed funding application up to Rs 10 lakh). Not selected for funding.',
  limitation:
    'Prototype only. No public users, downloads, benchmark accuracy claims, or clinical/field validation are claimed. Detection quality drops in crowded or dimly lit scenes.',
  links: [
    {
      label: 'View source on GitHub',
      href: 'https://github.com/aersews/drishti-mitra',
      external: true,
    },
  ],
  coverMotif: 'waves',
  coverCaption: 'Drishti Mitra — screenshot coming soon',
  seoTitle: 'Drishti Mitra Case Study — Offline Assistive Android App | Chandan Kumar',
  seoDescription:
    'Voice-first offline Android assistive prototype in Kotlin, Jetpack Compose and CameraX with Hindi and English speech. Startup Bihar final round.',
};
