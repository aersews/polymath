import type { ServiceItem } from './types';

export const SERVICES_HEADING = 'What do you need?';

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'app',
    title: 'An app',
    description: 'Android and web apps your customers can actually use.',
    tools: 'Flutter, React, Next.js, Node.js',
    enquiryTopic: 'App (Android / web)',
  },
  {
    id: 'ai',
    title: 'AI and automation',
    description: 'Let software do the looking, sorting and repeating.',
    tools: 'Computer vision, ML, LLM tools, workflows',
    enquiryTopic: 'AI tool or automation',
  },
  {
    id: 'website',
    title: 'A website or store',
    description: 'A fast site that explains what you sell and gets you enquiries.',
    tools: 'Websites, online stores, SEO',
    enquiryTopic: 'Website or store',
  },
];

export const ALSO_OFFERED = 'Also: UI/UX and brand design.';
export const ALSO_OFFERED_TOPIC = 'UI/UX and brand design';
