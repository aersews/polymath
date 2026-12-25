import type { CaseStudy } from '../types';

export const seebetter: CaseStudy = {
  slug: 'seebetter',
  index: '03',
  title: 'SeeBetter',
  headline: 'Early screening support for diabetic eye disease.',
  subtitle: 'EfficientNet-B3 with an image-quality check, exported to ONNX and MATLAB/Simulink.',
  category: 'Computer Vision & Healthcare Research',
  year: '2026',
  status: 'Prototype',
  statusTag: 'Prototype, not clinically validated',
  statusDetail: 'Prototype · internal APTOS test (n=732, AUC 0.979) · not clinically validated · not a medical device',
  benefitLine: 'Early screening support for diabetic eye disease.',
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
    'Diabetic retinopathy screening prototype pairing EfficientNet-B3 with an image-quality check, exported to ONNX and MATLAB/Simulink.',
  problem:
    'Low-quality or blurry retinal fundus photos produce unreliable model predictions. Screening prototypes need an upfront image-quality check and transparent, honest evaluation metrics before any clinical study is ever considered.',
  whatIBuilt: [
    'EfficientNet-B3 classification pipeline trained and evaluated on a locked internal split of the APTOS dataset (n = 732).',
    'Heuristic image-quality check designed to flag unusable captures prior to classification.',
    'Export pipelines to ONNX and MATLAB/Simulink for portable inference outside Python notebooks.',
    'Clear documentation stating dataset boundaries and why internal test scores are not clinical validation.',
  ],
  keyDecisions: [
    'Add an upfront image-quality gate before classification so poor or blurry captures are flagged instead of silently scored.',
    'Export the trained model to ONNX and MATLAB/Simulink to support portable evaluation outside Python notebooks.',
  ],
  result:
    'Internal APTOS locked test set (n = 732): AUC 0.979, QWK 0.90, sensitivity 91.9%, specificity 93.3%. Seva First finalist (not selected beyond the finalist stage).',
  resultNote:
    'Internal evaluation only — not clinically validated and not a medical device. Cannot be used for patient diagnosis.',
  metrics: [
    { label: 'Internal test set', value: 'n = 732', note: 'APTOS locked split' },
    { label: 'AUC', value: '0.979', note: 'Internal evaluation only' },
    { label: 'QWK', value: '0.90', note: 'Internal evaluation only' },
    { label: 'Sensitivity / Specificity', value: '91.9% / 93.3%', note: 'Not clinically validated' },
  ],
  recognition:
    'Seva First finalist (not selected beyond the finalist stage).',
  limitation:
    'Prototype; internal APTOS test (n = 732, AUC 0.979); not clinically validated; not a medical device. Cannot be used for patient diagnosis, and no real-world clinical deployment exists.',
  links: [
    {
      label: 'View source on GitHub',
      href: 'https://github.com/aersews/dr-screening',
      external: true,
    },
  ],
  enquiryTopic: 'AI tool or automation',
  coverMotif: 'grid',
  coverCaption: 'SeeBetter — screenshot pending',
  seoTitle: 'SeeBetter Case Study — Retinal Screening Prototype | Chandan Kumar',
  seoDescription:
    'Early screening support for diabetic eye disease. EfficientNet-B3 with an image-quality check exported to ONNX and MATLAB/Simulink. Not clinically validated.',
};
