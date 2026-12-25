import type { ProcessStep, SocialLink } from './types';

const WHATSAPP_NUMBER = '916207879671';
const WHATSAPP_PREFILL =
  "Hi Chandan, I'd like a fixed-scope quote for a project.";

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? WHATSAPP_PREFILL;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Single source of truth for identity, copy, links, and contact channels.
 * Leave any optional field empty ("") to hide its UI element automatically.
 */
export const PROFILE = {
  name: 'Chandan Kumar',
  handle: '@aersews',
  domain: 'aersews.in',
  siteUrl: 'https://aersews.in',
  location: 'Motihari, Bihar, India',

  // Contact channels (raw phone number is never rendered as plain text — WhatsApp link only)
  email: 'chandan.cse.ai@gmail.com',
  whatsappUrl: buildWhatsAppUrl(),

  // Verified profile links (empty href hides the link)
  links: [
    { label: 'GitHub', href: 'https://github.com/aersews', external: true },
    { label: 'LinkedIn', href: 'https://in.linkedin.com/in/aersews', external: true },
    { label: 'Buying Prompts', href: 'https://buyingprompts.com', external: true },
    { label: 'YouTube', href: 'https://youtube.com/@aiwithaersews', external: true },
  ] satisfies readonly SocialLink[],

  hero: {
    headline: 'Your idea, built into a working product.',
    subhead:
      "I'm Chandan. I build apps, AI tools and websites for founders and businesses. Tell me what you need and get a fixed-scope quote within 24 hours.",
    primaryCta: 'Get a quote',
    secondaryCta: 'See my work',
    sceneLabel: '3D scene coming in next phase',
  },

  howItWorks: [
    {
      step: '1',
      title: 'You tell me the problem.',
      description:
        'Send a short message about what you want to build, who will use it, and any deadline you have in mind.',
    },
    {
      step: '2',
      title: 'I send a fixed scope and quote within 24 hours.',
      description:
        'You receive a clear written scope covering deliverables, timeline, revisions, and what is excluded.',
    },
    {
      step: '3',
      title: 'I build and show you progress.',
      description:
        'We split work into clear checkpoints and I share working builds regularly so you can review early.',
    },
    {
      step: '4',
      title: 'We test and launch.',
      description:
        'After testing on target devices and final delivery, all source code and project files are handed over to you.',
    },
  ] satisfies readonly ProcessStep[],

  about: {
    heading: 'About',
    portraitAlt: 'Portrait of Chandan Kumar',
    bio: "I'm a B.Tech CSE (AI) student at Motihari College of Engineering with a diploma in Electrical Engineering, and the founder of Buying Prompts, an AI prompt marketplace running since 2023.",
    detail:
      'Based in Motihari, Bihar, working remotely with founders and businesses across India and worldwide. I explain trade-offs clearly and prefer tested software and honest limits over inflated claims.',
  },

  closing: {
    heading: "Tell me what you're trying to build.",
    subhead:
      'Share the essentials below and I will reply within 24 hours with next steps or a fixed-scope quote.',
    submitLabel: 'Send my enquiry',
    whatsappLabel: 'Chat on WhatsApp',
  },

  enquiryTopics: [
    'Website or store',
    'App (Android / web)',
    'AI tool or automation',
    'UI/UX and brand design',
    'Not sure yet',
  ] as const,
} as const;
