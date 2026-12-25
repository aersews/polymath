export type DemoLanguage = 'en' | 'hi';

export interface SamplePhoto {
  id: string;
  label: string;
  src: string;
  alt: string;
}

/**
 * Configuration for the "See what I build" on-device object detection demo.
 * Nothing is downloaded or imported until the visitor explicitly taps "Try it".
 *
 * Sample photos: leave empty until Chandan supplies real sample photos
 * (place files in public/images/ and add entries here).
 */
export const VISION_DEMO_CONFIG = {
  heading: 'See what I build',
  intro:
    'Try a lightweight on-device object detector powered by MediaPipe and EfficientDet-Lite. Nothing loads until you tap "Try it".',
  privacyNote: 'Your camera stays on your device.',
  privacyDetail:
    'Frames are processed locally in your browser. No video or photo is uploaded to any server.',
  tryLabel: 'Try it',
  cameraLabel: 'Use my camera',
  sampleLabel: 'Use a sample photo',
  stopLabel: 'Stop camera',
  closingHeading: 'Want AI like this in your product?',
  closingCta: 'Get a quote',
  enquiryTopic: 'AI tool or automation',
  wasmBasePath: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm',
  modelAssetPath:
    'https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite',
  scoreThreshold: 0.42,
  maxResults: 6,
  /** Only add photos supplied by Chandan. Empty by default. */
  samplePhotos: [] as readonly SamplePhoto[],
} as const;

/**
 * Hindi translations for COCO-80 object labels produced by EfficientDet-Lite.
 * Falls back gracefully to the original English label if an entry is missing.
 */
export const COCO_LABEL_HINDI: Readonly<Record<string, string>> = {
  person: 'व्यक्ति',
  bicycle: 'साइकिल',
  car: 'कार',
  motorcycle: 'मोटरसाइकिल',
  airplane: 'हवाई जहाज़',
  bus: 'बस',
  train: 'ट्रेन',
  truck: 'ट्रक',
  boat: 'नाव',
  'traffic light': 'ट्रैफ़िक लाइट',
  'fire hydrant': 'फायर हाइड्रेंट',
  'stop sign': 'स्टॉप साइन',
  'parking meter': 'पार्किंग मीटर',
  bench: 'बेंच',
  bird: 'पक्षी',
  cat: 'बिल्ली',
  dog: 'कुत्ता',
  horse: 'घोड़ा',
  sheep: 'भेड़',
  cow: 'गाय',
  elephant: 'हाथी',
  bear: 'भालू',
  zebra: 'ज़ेब्रा',
  giraffe: 'जिराफ़',
  backpack: 'बैकपैक',
  umbrella: 'छाता',
  handbag: 'हैंडबैग',
  tie: 'टाई',
  suitcase: 'सूटकेस',
  frisbee: 'फ़्रिस्बी',
  skis: 'स्की',
  snowboard: 'स्नोबोर्ड',
  'sports ball': 'गेंद',
  kite: 'पतंग',
  'baseball bat': 'बल्ला',
  'baseball glove': 'दस्ताना',
  skateboard: 'स्केटबोर्ड',
  surfboard: 'सर्फ़बोर्ड',
  'tennis racket': 'टेनिस रैकेट',
  bottle: 'बोतल',
  'wine glass': 'काँच का गिलास',
  cup: 'कप',
  fork: 'काँटा',
  knife: 'चाकू',
  spoon: 'चम्मच',
  bowl: 'कटोरा',
  banana: 'केला',
  apple: 'सेब',
  sandwich: 'सैंडविच',
  orange: 'संतरा',
  broccoli: 'ब्रोकली',
  carrot: 'गाजर',
  'hot dog': 'हॉट डॉग',
  pizza: 'पिज़्ज़ा',
  donut: 'डोनट',
  cake: 'केक',
  chair: 'कुर्सी',
  couch: 'सोफ़ा',
  'potted plant': 'गमले का पौधा',
  bed: 'बिस्तर',
  'dining table': 'मेज़',
  toilet: 'टॉयलेट',
  tv: 'टीवी',
  laptop: 'लैपटॉप',
  mouse: 'माउस',
  remote: 'रिमोट',
  keyboard: 'कीबोर्ड',
  'cell phone': 'मोबाइल फ़ोन',
  microwave: 'माइक्रोवेव',
  oven: 'ओवन',
  toaster: 'टोस्टर',
  sink: 'सिंक',
  refrigerator: 'फ़्रिज',
  book: 'किताब',
  clock: 'घड़ी',
  vase: 'फूलदान',
  scissors: 'कैंची',
  'teddy bear': 'टेडी बियर',
  'hair drier': 'हेयर ड्रायर',
  toothbrush: 'टूथब्रश',
  // Common everyday aliases if emitted by variant label maps
  table: 'मेज़',
  door: 'दरवाज़ा',
  sofa: 'सोफ़ा',
  phone: 'फ़ोन',
  'dining_table': 'मेज़',
};

export function translateLabel(englishLabel: string, language: DemoLanguage): string {
  const key = englishLabel.trim().toLowerCase();
  if (language === 'hi') {
    return COCO_LABEL_HINDI[key] ?? englishLabel;
  }
  return englishLabel;
}
