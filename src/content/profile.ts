import type { ProcessStep } from './types';

/**
 * Single source of truth for contact details, availability, and site-wide copy.
 * Edit this file to update availability month, reply time, links, or payment terms
 * without touching any component code.
 */
export const PROFILE = {
  name: 'Chandan Kumar',
  shortName: 'Chandan (KRC) Kumar',
  handle: '@aersews',
  domain: 'aersews.in',
  siteUrl: 'https://aersews.in',
  location: 'Motihari, Bihar, India',
  regionNote: 'Open to projects across India and remote worldwide',

  // Easy-to-edit availability and pricing messaging
  availability: 'Taking 2 new projects in January 2027',
  availabilityMonth: 'January 2027',
  projectsPerMonth: 2,
  replyTime: 'within 24 hours',
  pricingNote: 'Fixed-scope packages, quote within 24 hours',

  // Contact channels (phone number is NEVER rendered as plain text — WhatsApp button only)
  email: 'chandan.cse.ai@gmail.com',
  whatsappUrl: 'https://wa.me/916207879671',
  bookingUrl: 'https://calendly.com/acccccccc31/30min',

  // Public profiles
  links: {
    github: 'https://github.com/aersews',
    linkedin: 'https://in.linkedin.com/in/aersews',
    youtubeCurrent: 'https://youtube.com/@aiwithaersews',
    youtubeKrc: 'https://www.youtube.com/@krcpictures',
    krcBlog: 'https://krcpictures.com',
    buyingPrompts: 'https://buyingprompts.com',
    startupJunction: 'https://startup-junction.in',
    x: 'https://x.com/aersews',
    instagram: 'https://instagram.com/aersews',
    resumePdf:
      'https://drive.google.com/file/d/1r7x1MyX3Rrr503AAChhZHEl9UrJsbs7u/view?usp=drive_link',
  },

  hero: {
    headline: 'I build apps, AI tools and websites for founders and businesses.',
    subhead:
      'Fast, tested and explained in plain language. Focused on startups and small businesses in India, colleges and institutions, and remote teams worldwide.',
    primaryCta: 'Start a project',
    secondaryCta: 'See my work',
  },

  about: {
    heading: 'Background',
    paragraphs: [
      'I started with a Diploma in Electrical Engineering in Bihar (2018–2021), then spent 2021 to 2025 building independent websites, blogs, e-commerce storefronts and an AI prompt marketplace. That period taught me how SEO, storefronts, distribution and clear writing actually work.',
      'Since September 2025 I have been studying B.Tech in Computer Science and Engineering (Artificial Intelligence) at Motihari College of Engineering (BEU Patna, expected 2028, CGPA 8.65, currently 5th semester). Today I build mobile and web apps, applied computer vision prototypes, and automation tools end to end.',
      'I write in Hindi and English, explain trade-offs honestly, and prefer tested software and transparent evaluation over impressive-looking numbers.',
    ],
    creatorNote: {
      text: 'Outside client and engineering work, I previously grew the KRC Pictures YouTube channel past 40,000 subscribers and a tutorial blog at krcpictures.com that peaked at about 90,000 monthly visitors (self-reported). I now share AI builds and notes on @aiwithaersews.',
    },
    hiringCta: {
      label: 'Hire me for an internship / full-time role',
      note: 'Available for AI/ML, Flutter, and full-stack software roles (India or remote).',
    },
  },

  paymentTerms: {
    summary: '40% advance · 30% at midpoint milestone · 30% on delivery',
    ownership: 'Full source code and project files are handed over after final payment.',
    revisions: 'Two revision rounds are included in every fixed-scope quote.',
  },

  process: [
    {
      step: '01',
      title: 'Discovery',
      description:
        'Share your goal, audience, and constraints by email, WhatsApp, or a 30-minute call. We agree on the core problem before writing code.',
    },
    {
      step: '02',
      title: 'Fixed-scope quote',
      description:
        'Within 24 hours you get a plain-language proposal listing deliverables, milestones, timeline, revision rounds, and what is out of scope.',
    },
    {
      step: '03',
      title: 'Build & weekly updates',
      description:
        'Work starts with a 40% advance. You receive concise weekly progress builds and a clear midpoint checkpoint (30%) so nothing surprises you.',
    },
    {
      step: '04',
      title: 'Handover & ownership',
      description:
        'After final testing and delivery (30%), all source code, assets, deployment notes, and project files are handed over directly to you.',
    },
  ] satisfies readonly ProcessStep[],

  privacyNotice:
    'Only the name, email, project topic, and message you submit are used to reply to your enquiry. Messages are kept only for the duration of our conversation and are never sold or shared with third parties.',
} as const;
