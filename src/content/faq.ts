import type { FaqItem } from './types';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'How do pricing and quotes work?',
    answer:
      'Every project is quoted as a fixed-scope package within 24 hours of our initial discussion. I do not publish flat rates because an MVP app, a landing page, and a computer vision pipeline have very different scopes.',
  },
  {
    question: 'What is the typical turnaround time?',
    answer:
      'Video edits typically take 3–7 days. Websites and UI/UX packages take 1–3 weeks. Mobile apps, full-stack builds, and applied AI prototypes typically take 2–8 weeks depending on scope, assets, and data readiness.',
  },
  {
    question: 'What are your payment terms and revision rounds?',
    answer:
      '40% advance to start, 30% at the agreed midpoint milestone, and 30% on final delivery. Two revision rounds are included in every quote; extra scope changes are quoted separately before work begins.',
  },
  {
    question: 'Do I own the source code and project files?',
    answer:
      'Yes. Full source code, Figma/design files, and project documentation are handed over to you after the final payment clears.',
  },
  {
    question: 'Do you handle hosting, domains, and deployment?',
    answer:
      'I help deploy to your own accounts (Vercel, Firebase, Render, MongoDB Atlas, Play Store or your WordPress host) so you stay in full control of billing, keys, and uptime. Ongoing hosting fees are paid directly to the provider by you.',
  },
  {
    question: 'Do you offer support after delivery?',
    answer:
      'Yes. Bug fixes directly caused by my code are addressed during the handover window. For ongoing feature work, maintenance, or model updates after launch, we can agree on a short follow-up scope.',
  },
  {
    question: 'Can you sign an NDA and work with international clients?',
    answer:
      'Yes, I can sign a straightforward mutual NDA before reviewing private code or business data. I work comfortably with clients across India and internationally over async email, WhatsApp, and scheduled video calls.',
  },
  {
    question: 'What will you not take on?',
    answer:
      'I do not take on deceptive marketing, plagiarised academic submissions, fake reviews/metrics, medical diagnostic deployments without proper clinical validation, or projects that hide critical limitations from end users.',
  },
];
