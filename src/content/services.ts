import type { ServiceItem } from './types';

export const SERVICES_HEADING = 'What do you need?';

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'app',
    title: 'An app',
    description: 'Android and web apps your customers can actually use.',
    tools: 'Flutter, React, Next.js, Node.js',
  },
  {
    id: 'ai',
    title: 'AI and automation',
    description: 'Let software do the looking, sorting and repeating.',
    tools: 'Computer vision, ML, LLM tools, workflows',
  },
  {
    id: 'website',
    title: 'A website or store',
    description: 'A fast site that explains what you sell and gets you enquiries.',
    tools: 'Websites, online stores, SEO',
  },
];

export const ALSO_OFFERED = 'Also: UI/UX and brand design.';
