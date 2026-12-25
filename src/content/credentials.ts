import type {
  AwardEntry,
  EducationEntry,
  ProofItem,
  PublicationEntry,
} from './types';

export const PROOF_STRIP: readonly ProofItem[] = [
  {
    label: 'NCACE-2026',
    value: 'Best Paper',
    detail: 'Concrete crack detection CNN paper (March 2026)',
    href: '/work/crack-detection',
  },
  {
    label: 'Startup Bihar',
    value: 'Final round',
    detail: 'Drishti Mitra pitch, 30 Nov 2026',
    href: '/work/drishti-mitra',
  },
  {
    label: 'Seva First',
    value: 'Finalist',
    detail: 'SeeBetter retinal screening prototype',
    href: '/work/seebetter',
  },
  {
    label: 'Hackathons',
    value: 'SIH & ISRO BAH',
    detail: '2026 participant (PS26121 & AstroLens AI)',
    href: '#credentials',
  },
  {
    label: 'GitHub repos',
    value: '563 tests',
    detail: 'SheSafe (405), ResearchLab AI (135), Digital Detox (23)',
    href: 'https://github.com/aersews',
    external: true,
  },
];

export const EDUCATION: readonly EducationEntry[] = [
  {
    period: 'Sep 2025 – Present (expected 2028)',
    institution: 'Motihari College of Engineering (BEU Patna)',
    program: 'B.Tech, Computer Science & Engineering (Artificial Intelligence)',
    detail: 'Currently 5th semester (Dec 2026) · CGPA 8.65 (self-reported)',
  },
  {
    period: 'Aug 2018 – Oct 2021',
    institution: 'Government Polytechnic College, Bihar',
    program: 'Diploma in Electrical Engineering (3-year)',
    detail: 'Grade 9/10 on LinkedIn (self-reported)',
  },
];

export const PUBLICATIONS: readonly PublicationEntry[] = [
  {
    title:
      'Comparative Analysis of Lightweight CNN Architectures for Real-Time Concrete Crack Detection in Low-Resource Environments',
    venue: 'NCACE-2026, Motihari College of Engineering · 13–14 March 2026',
    detail:
      'Paper ID 913 · Certificate NCACE-2026/BPA/9 (track: Computing, AI and Digital Innovations). Co-authors: Chandan Kumar, Aayushi Bharti, Vijay Kumar, Nitesh Singh.',
    statusLabel: 'Best Paper Award',
  },
  {
    title:
      'Reproducible Machine Learning Framework and Web-Based Tool for Non-Destructive Prediction of Concrete Compressive Strength',
    venue: 'Venue not yet announced',
    detail:
      '1,030 samples, 14 regression models (CatBoost R² 0.94, RMSE 3.95 MPa, MAE 2.55 MPa). Authors: Chandan Kumar, Vijay Kumar (corresponding), Alok Singh, Nitesh Singh, Aayushi Bharti.',
    statusLabel: 'Manuscript (not published)',
  },
  {
    title: 'NEP 2020 explainable early-warning system for student success',
    venue: 'BMCE, Motihari',
    detail:
      'OULAD dataset, CatBoost: 93.96% accuracy, ROC-AUC 0.9838. Forthcoming — pending publication.',
    statusLabel: 'Pending publication',
  },
];

export const AWARDS: readonly AwardEntry[] = [
  {
    title: 'Best Paper Award',
    event: 'NCACE-2026 (1st National Conference on Advances in Civil Engineering)',
    year: 'March 2026',
    note: 'Certificate NCACE-2026/BPA/9 — available on request.',
  },
  {
    title: 'Final-round pitch',
    event: 'Startup Bihar (Drishti Mitra)',
    year: 'November 2026',
    note: 'Seed funding application up to Rs 10 lakh. Reached final-round pitch; not selected for funding.',
  },
  {
    title: 'Finalist',
    event: 'Seva First (SeeBetter prototype)',
    year: '2026',
    note: 'Finalist; not selected beyond the finalist stage.',
  },
  {
    title: 'Participant',
    event: 'Smart India Hackathon 2026 (PS26121, Team MMC)',
    year: '2026',
    note: 'NWIS prototype on synthetic demonstration data. Participation, not a win.',
  },
  {
    title: 'Participant',
    event: 'ISRO Bharatiya Antariksh Hackathon (BAH) 2026',
    year: '2026',
    note: 'AstroLens AI exoplanet-detection pipeline. Participation, not a win.',
  },
  {
    title: 'NPTEL Soft Skills Certification',
    event: 'NPTEL',
    year: 'Completed',
    note: 'Score 86%, top 5% (self-reported).',
  },
];
