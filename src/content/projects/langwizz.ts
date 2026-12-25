import type { CaseStudy } from '../types';

export const langwizz: CaseStudy = {
  slug: 'langwizz',
  index: '05',
  title: 'Langwizz',
  subtitle: 'Flutter language-learning app with real-time chat and calls',
  category: 'Mobile & Full-Stack App',
  year: '2025–2026',
  status: 'Working build',
  statusTag: 'Working build',
  statusDetail: 'Working build · not published on app stores',
  benefitLine: 'Language learning through live human conversation alongside structured practice.',
  role: 'Solo Mobile & Backend Developer',
  stack: [
    'Flutter',
    'Dart',
    'BLoC',
    'GoRouter',
    'Hive',
    'Socket.IO',
    'WebRTC',
    'Firebase Push',
    'Node.js',
    'Express',
    'MongoDB / Mongoose',
  ],
  summary:
    'A cross-platform Flutter app and Node.js backend exploring language learning through live human conversation alongside structured practice.',
  problem:
    'Many language apps focus heavily on solo flashcards and multiple-choice drills. Learners often struggle when switching to spontaneous conversation with another person.',
  whatIBuilt: [
    'Cross-platform Flutter client (langwizz-app) structured with BLoC state management, GoRouter navigation, and local caching via Hive.',
    'Real-time messaging and live call signalling built with Socket.IO, WebRTC, and Firebase push notifications.',
    'Node.js, Express, and MongoDB/Mongoose backend (langwizz) handling user state, rooms, and persistent conversation data.',
    'Modular codebase maintained across long-horizon iterations to keep client state predictable across reconnects.',
  ],
  metrics: [
    { label: 'Client framework', value: 'Flutter / Dart', note: 'BLoC + GoRouter + Hive' },
    { label: 'Real-time layer', value: 'Socket.IO & WebRTC', note: 'Plus Firebase push' },
    { label: 'Backend', value: 'Node.js / Express', note: 'MongoDB / Mongoose' },
    { label: 'Release state', value: 'Working build', note: 'Not yet on Play / App Store' },
  ],
  limitation:
    'Working build only — not a published app store release. No public users, downloads, revenue, or synthetic latency figures are claimed.',
  links: [
    {
      label: 'GitHub profile (aersews)',
      href: 'https://github.com/aersews',
      external: true,
    },
  ],
  coverMotif: 'nodes',
  coverCaption: 'Langwizz — screenshot coming soon',
  seoTitle: 'Langwizz Case Study — Flutter Language-Learning App | Chandan Kumar',
  seoDescription:
    'Cross-platform Flutter language-learning app with BLoC, Socket.IO, WebRTC, Firebase push and a Node.js/Express/MongoDB backend. Working build.',
  note: 'Correction: built in Flutter and Dart (not React Native / Expo as stated on an earlier version of this site).',
};
