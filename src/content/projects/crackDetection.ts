import type { CaseStudy } from '../types';

export const crackDetection: CaseStudy = {
  slug: 'crack-detection',
  index: '04',
  title: 'Concrete Crack Detection',
  headline: 'Finding cracks in concrete from photos.',
  subtitle: 'NCACE-2026 Best Paper comparing MobileNetV2, a small custom CNN, and EfficientNetB0.',
  category: 'Applied Research & Edge CV',
  year: '2026',
  status: 'Research paper',
  statusTag: 'Research paper',
  statusDetail: 'Best Paper Award · NCACE-2026 (13–14 March 2026)',
  benefitLine: 'Finding cracks in concrete from photos.',
  role: 'Co-author & ML Researcher',
  stack: [
    'Python',
    'MobileNetV2',
    'Custom TinyCNN',
    'EfficientNetB0',
    'TensorFlow / PyTorch',
  ],
  summary:
    'NCACE-2026 Best Paper (March 2026) comparing MobileNetV2, a small custom CNN, and EfficientNetB0 on a public 40,000-image concrete crack dataset.',
  problem:
    'Large deep vision models are impractical to run on low-resource inspection devices or CPUs without GPUs. The study compared compact architectures on both classification performance and CPU inference speed.',
  whatIBuilt: [
    'Compared MobileNetV2 (2.43M parameters, 70.7 ms CPU inference), a small custom TinyCNN (0.10M parameters), and EfficientNetB0.',
    'Trained and evaluated on a public 40,000-image concrete crack dataset.',
    'Presented at NCACE-2026 (1st National Conference on Advances in Civil Engineering, Motihari College of Engineering, 13–14 March 2026), Paper ID 913.',
    'Ran a later self-audit to inspect data-split integrity rather than blindly defending the original headline figures.',
  ],
  keyDecisions: [
    'Benchmark compact models alongside CPU inference speed and parameter count, not accuracy alone, to reflect low-resource inspection hardware.',
    'Keep later follow-up audit work on SDNET2018 with nested cross-validation strictly separate from the original NCACE-2026 conference results.',
  ],
  result:
    'Best Paper Award at NCACE-2026 (March 2026, Paper ID 913, Certificate NCACE-2026/BPA/9; track: Computing, AI and Digital Innovations). Co-authors: Chandan Kumar, Aayushi Bharti, Vijay Kumar, Nitesh Singh.',
  resultNote:
    'A later self-audit found possible train/test overlap in the original setup. Treat the original figures accordingly. Separate follow-up work using SDNET2018 is kept strictly separate and is not merged into these results.',
  metrics: [
    { label: 'MobileNetV2', value: '99.68%', note: '2.43M params · 70.7 ms CPU' },
    { label: 'Custom TinyCNN', value: '99.07%', note: '0.10M params' },
    { label: 'Dataset', value: '40,000 images', note: 'Public concrete crack dataset' },
    { label: 'Certificate ID', value: 'NCACE-2026/BPA/9', note: 'Paper ID 913 · March 2026' },
  ],
  recognition:
    'Best Paper Award — NCACE-2026 (March 2026). Co-authors: Chandan Kumar, Aayushi Bharti, Vijay Kumar, Nitesh Singh.',
  limitation:
    'A later self-audit found possible train/test overlap in the original setup. Follow-up SDNET2018 nested cross-validation work (NICEDT) is kept strictly separate and is not merged into these results.',
  links: [
    {
      label: 'Request paper details or certificate',
      href: 'mailto:chandan.cse.ai@gmail.com?subject=NCACE-2026%20Crack%20Detection%20Paper%20Inquiry',
    },
  ],
  enquiryTopic: 'AI tool or automation',
  coverMotif: 'mesh',
  coverCaption: 'Concrete Crack Detection — paper figure pending',
  seoTitle: 'Concrete Crack Detection Research — NCACE-2026 Best Paper | Chandan Kumar',
  seoDescription:
    'Finding cracks in concrete from photos. NCACE-2026 Best Paper (March 2026) comparing MobileNetV2, a small custom CNN and EfficientNetB0 on a public 40,000-image dataset, with self-audit notes.',
  note: 'Correction: awarded at NCACE-2026 in March 2026 (not 2024 as stated previously), comparing MobileNetV2, custom TinyCNN, and EfficientNetB0.',
};
