import type { CaseStudy } from '../types';

export const crackDetection: CaseStudy = {
  slug: 'crack-detection',
  index: '05',
  title: 'Concrete Crack Detection',
  subtitle: 'Comparative analysis of lightweight CNNs in low-resource environments',
  category: 'Applied Research & Edge CV',
  year: '2026',
  status: 'Research paper',
  statusDetail: 'Best Paper Award · NCACE-2026 (13–14 March 2026)',
  role: 'Co-author & ML Researcher',
  stack: [
    'Python',
    'MobileNetV2',
    'Custom TinyCNN',
    'EfficientNetB0',
    'TensorFlow / PyTorch',
  ],
  summary:
    'Award-winning conference paper comparing MobileNetV2, a custom TinyCNN, and EfficientNetB0 for concrete crack detection on constrained hardware.',
  problem:
    'Large deep vision models are impractical to run on low-resource inspection devices or CPUs without GPUs. The study benchmarked compact architectures on both accuracy and CPU inference efficiency.',
  whatIBuilt: [
    'Evaluated MobileNetV2 (99.68% accuracy, 2.43M parameters, 70.7 ms CPU inference), a custom TinyCNN (99.07% accuracy, 0.10M parameters), and EfficientNetB0 in comparison.',
    'Trained and evaluated on a 40,000-image public concrete crack dataset.',
    'Presented at NCACE-2026 (1st National Conference on Advances in Civil Engineering, Motihari College of Engineering, 13–14 March 2026), Paper ID 913.',
    'Conducted a later self-audit to inspect data-split integrity rather than blindly defending headline accuracy numbers.',
  ],
  metrics: [
    { label: 'MobileNetV2', value: '99.68%', note: '2.43M params · 70.7 ms CPU' },
    { label: 'Custom TinyCNN', value: '99.07%', note: '0.10M params' },
    { label: 'Dataset', value: '40,000 images', note: 'Public concrete crack dataset' },
    { label: 'Certificate ID', value: 'NCACE-2026/BPA/9', note: 'Paper ID 913 · March 2026' },
  ],
  recognition:
    'Best Paper Award — NCACE-2026 (track: Computing, AI and Digital Innovations). Co-authors: Chandan Kumar, Aayushi Bharti, Vijay Kumar, Nitesh Singh.',
  limitation:
    'My own later audit found possible train/test split overlap in the original setup. Treat the 99.68% figure accordingly. Separate follow-up audit work using SDNET2018 and nested cross-validation (NICEDT) is kept strictly separate and is not merged into these results.',
  links: [
    {
      label: 'Request paper details or certificate',
      href: 'mailto:chandan.cse.ai@gmail.com?subject=NCACE-2026%20Crack%20Detection%20Paper%20Inquiry',
    },
  ],
  coverMotif: 'mesh',
  coverCaption: 'Concrete Crack Detection — figure preview coming soon',
  seoTitle: 'Concrete Crack Detection Research — NCACE-2026 Best Paper | Chandan Kumar',
  seoDescription:
    'NCACE-2026 Best Paper comparing MobileNetV2 (99.68%, 2.43M params, 70.7 ms CPU), custom TinyCNN (0.10M, 99.07%) and EfficientNetB0 with honest audit notes.',
  note: 'Correction: awarded at NCACE-2026 in March 2026 (not 2024 as stated previously), comparing MobileNetV2, custom TinyCNN, and EfficientNetB0.',
};
