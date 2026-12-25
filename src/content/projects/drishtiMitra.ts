import type { CaseStudy } from '../types';

export const drishtiMitra: CaseStudy = {
  slug: 'drishti-mitra',
  index: '02',
  title: 'Drishti Mitra',
  headline: 'Spoken help for blind and low-vision users, without the internet.',
  subtitle: 'Offline, voice-first assistive Android prototype with Hindi and English speech.',
  category: 'Mobile & On-Device AI',
  year: '2026',
  status: 'Prototype',
  statusTag: 'Prototype',
  statusDetail: 'Working prototype, not validated in the field · Startup Bihar final round (30 Nov 2026)',
  benefitLine: 'Spoken help for blind and low-vision users, without the internet.',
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
    'Offline, voice-first assistive Android prototype helping blind and low-vision users detect objects, read printed text, and recognise familiar faces with Hindi and English speech.',
  problem:
    'Many assistive vision apps rely on steady mobile data or cloud subscriptions, making them slow or unusable indoors, in rural areas, or on low-cost Android phones. Users also need clear Hindi and English speech output rather than cluttered visual screens.',
  whatIBuilt: [
    'Voice-first Android camera pipeline built with Kotlin, Jetpack Compose, and CameraX.',
    'Offline object detection using EfficientDet-Lite2 as default (with YOLO26n available as an optional detector).',
    'On-device text reading (OCR), face recognition, and scene description running without an internet connection.',
    'Bilingual Hindi and English speech feedback (screen readout showed ~6.2 FPS, 4 ms as displayed, Hindi at 1.0x speech, Offline).',
    'Own checks across 5 Android phones and 10 locations; works best in low-density environments for detecting people, doors, tables, books, and laptops.',
  ],
  keyDecisions: [
    'Run object detection, text reading, and face recognition completely offline on-device so the app does not depend on mobile data or cloud subscriptions.',
    'Lead with Hindi and English spoken feedback instead of complex visual controls.',
  ],
  result:
    'Working Android prototype reached the Startup Bihar final round (pitch to expert panel, 30 November 2026; seed funding application up to Rs 10 lakh). Not selected for funding.',
  metrics: [
    { label: 'Own checks', value: '5 phones / 10 locations', note: 'Best in low-density scenes' },
    { label: 'Connectivity', value: '100% offline', note: 'No cloud dependency' },
    { label: 'Languages', value: 'Hindi & English', note: 'Voice-first output' },
    { label: 'Observed display', value: '~6.2 FPS', note: 'Shown on app screen during check' },
  ],
  recognition:
    'Reached the Startup Bihar final round (pitch to expert panel, 30 November 2026; seed funding application up to Rs 10 lakh). Not selected for funding.',
  limitation:
    'Working prototype, not validated in the field. No public users, downloads, benchmark accuracy claims, or clinical validation are claimed. Detection quality drops in crowded or dimly lit scenes.',
  links: [
    {
      label: 'View source on GitHub',
      href: 'https://github.com/aersews/drishti-mitra',
      external: true,
    },
  ],
  enquiryTopic: 'App (Android / web)',
  coverMotif: 'waves',
  coverCaption: 'Drishti Mitra — screenshot pending',
  seoTitle: 'Drishti Mitra Case Study — Offline Assistive Android App | Chandan Kumar',
  seoDescription:
    'Spoken help for blind and low-vision users, without the internet. Offline Android prototype in Kotlin, Jetpack Compose and CameraX with Hindi and English speech.',
};
