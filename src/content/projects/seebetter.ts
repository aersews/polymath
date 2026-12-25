import type { CaseStudy } from '../types';

export const seebetter: CaseStudy = {
  slug: 'seebetter',
  index: '02',
  title: 'SeeBetter',
  subtitle: 'Diabetic retinopathy screening prototype (internal evaluation only)',
  category: 'Computer Vision & Healthcare Research',
  year: '2026',
  status: 'Prototype',
  statusDetail: 'Prototype · internal evaluation only · not clinically validated',
  role: 'ML Developer & Systems Builder',
  stack: [
    'Python',
    'PyTorch',
    'EfficientNet-B3',
    'OpenCV',
    'ONNX Export',
    'MATLAB / Simulink Export',
  ],
  summary:
    'A diabetic retinopathy screening prototype pairing EfficientNet-B3 with a heuristic image-quality gate, exported to ONNX and MATLAB/Simulink for further evaluation.',
  problem:
    'Low-quality or blurry retinal fundus photos produce unreliable model predictions. Screening prototypes need an upfront image-quality check and transparent, honest evaluation metrics before any clinical study is ever considered.',
  whatIBuilt: [
    'EfficientNet-B3 classification pipeline trained and evaluated against a locked internal test split of the APTOS dataset (n = 732).',
    'Heuristic image-quality gate designed to flag unusable captures prior to classification.',
    'Export pipelines to ONNX and MATLAB/Simulink to support portable inference experiments outside Python notebooks.',
    'Clear documentation stating evaluation scope, dataset boundaries, and why internal test scores are not clinical validation.',
  ],
  metrics: [
    { label: 'Internal test set', value: 'n = 732', note: 'APTOS locked split' },
    { label: 'AUC', value: '0.979', note: 'Internal evaluation only' },
    { label: 'QWK', value: '0.90', note: 'Internal evaluation only' },
    { label: 'Sensitivity / Specificity', value: '91.9% / 93.3%', note: 'Not clinically validated' },
  ],
  recognition:
    'Seva First finalist (not selected beyond the finalist stage).',
  limitation:
    'Prototype, internal evaluation only, not clinically validated, and not a medical device. Cannot be used for patient diagnosis, and no real-world clinical deployment exists.',
  links: [
    {
      label: 'View source on GitHub',
      href: 'https://github.com/aersews/dr-screening',
      external: true,
    },
  ],
  coverMotif: 'grid',
  coverCaption: 'SeeBetter — screenshot coming soon',
  seoTitle: 'SeeBetter Case Study — Retinal Screening Prototype | Chandan Kumar',
  seoDescription:
    'Diabetic retinopathy screening prototype using EfficientNet-B3 with ONNX export. Internal APTOS test (n=732, AUC 0.979). Not clinically validated.',
};
