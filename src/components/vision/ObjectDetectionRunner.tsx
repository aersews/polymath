import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CameraOff,
  Image as ImageIcon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Detection, ObjectDetector } from '@mediapipe/tasks-vision';
import {
  translateLabel,
  VISION_DEMO_CONFIG,
  type DemoLanguage,
  type SamplePhoto,
} from '../../content/visionDemo';
import { trackEvent } from '../../lib/analytics';
import { ViewfinderCorners } from '../ViewfinderCorners';

type RunnerMode = 'idle' | 'loading-model' | 'camera' | 'sample' | 'error';

interface CaptionItem {
  label: string;
  score: number;
}

interface ObjectDetectionRunnerProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

const SPEECH_COOLDOWN_MS = 3500;
const BOX_YELLOW = '#F2B705';
const LABEL_INK = '#12161C';

function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getCameraSupportError(): string | null {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'Camera access is not available in this environment.';
  }
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    return 'Your browser does not support camera access here (or this page is not running over HTTPS). Try a recent version of Chrome, Edge, Safari, or Firefox.';
  }
  return null;
}

function describeCameraError(err: unknown): string {
  const name = err instanceof Error ? err.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return 'Camera permission was denied. Allow camera access in your browser site settings and tap "Use my camera" to try again.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No camera was found on this device.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Your camera is already being used by another app or tab. Close it and try again.';
  }
  return 'Could not start the camera. Check your browser permissions and try again.';
}

export default function ObjectDetectionRunner({ sectionRef }: ObjectDetectionRunnerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sampleImgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const detectorRef = useRef<ObjectDetector | null>(null);
  const runningModeRef = useRef<'IMAGE' | 'VIDEO'>('VIDEO');
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const lastSpokenAtRef = useRef<number>(0);
  const lastSpokenKeyRef = useRef<string>('');
  const mountedRef = useRef<boolean>(true);
  const languageRef = useRef<DemoLanguage>('en');
  const speakEnabledRef = useRef<boolean>(false);

  const [mode, setMode] = useState<RunnerMode>('idle');
  const [statusMessage, setStatusMessage] = useState<string>(
    'Choose "Use my camera" or "Use a sample photo" to begin. Your camera stays on your device.',
  );
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [language, setLanguage] = useState<DemoLanguage>('en');
  const [speakEnabled, setSpeakEnabled] = useState<boolean>(false);
  const [captions, setCaptions] = useState<readonly CaptionItem[]>([]);
  const [selectedSample, setSelectedSample] = useState<SamplePhoto | null>(null);
  const [showSampleNotice, setShowSampleNotice] = useState<boolean>(false);
  const [speechAvailable] = useState<boolean>(() => isSpeechSupported());

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    speakEnabledRef.current = speakEnabled;
    if (!speakEnabled && isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
  }, [speakEnabled]);

  const stopSpeech = useCallback(() => {
    if (isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const clearOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const stopCamera = useCallback(
    (nextStatus?: string) => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.srcObject = null;
      }
      lastVideoTimeRef.current = -1;
      stopSpeech();
      clearOverlay();
      setCaptions([]);
      setMode((prev) => (prev === 'camera' || prev === 'loading-model' ? 'idle' : prev));
      if (nextStatus) {
        setStatusMessage(nextStatus);
      }
    },
    [clearOverlay, stopSpeech],
  );

  const speakCaptions = useCallback((items: readonly CaptionItem[]) => {
    if (!speakEnabledRef.current || !isSpeechSupported() || items.length === 0) return;

    const uniqueLabels = Array.from(new Set(items.map((item) => item.label))).slice(0, 3);
    const key = `${languageRef.current}:${uniqueLabels.join(',')}`;
    const now = Date.now();

    if (key === lastSpokenKeyRef.current && now - lastSpokenAtRef.current < SPEECH_COOLDOWN_MS) {
      return;
    }
    if (now - lastSpokenAtRef.current < 1600) {
      return;
    }

    lastSpokenKeyRef.current = key;
    lastSpokenAtRef.current = now;

    const utterance = new SpeechSynthesisUtterance(uniqueLabels.join(', '));
    utterance.lang = languageRef.current === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 1.0;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, []);

  const drawDetections = useCallback(
    (detections: readonly Detection[], sourceWidth: number, sourceHeight: number) => {
      const canvas = canvasRef.current;
      if (!canvas || sourceWidth === 0 || sourceHeight === 0) return;

      if (canvas.width !== sourceWidth || canvas.height !== sourceHeight) {
        canvas.width = sourceWidth;
        canvas.height = sourceHeight;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const lineWidth = Math.max(2, Math.round(sourceWidth / 220));
      const fontSize = Math.max(13, Math.round(sourceWidth / 38));
      const padX = Math.round(fontSize * 0.5);
      const padY = Math.round(fontSize * 0.3);

      ctx.font = `700 ${fontSize}px "Atkinson Hyperlegible Next Variable", sans-serif`;
      ctx.textBaseline = 'top';

      const nextCaptions: CaptionItem[] = [];

      for (const detection of detections) {
        const box = detection.boundingBox;
        const topCategory = detection.categories?.[0];
        if (!box || !topCategory) continue;

        const rawLabel = topCategory.categoryName || 'object';
        const translated = translateLabel(rawLabel, languageRef.current);
        const pct = Math.round((topCategory.score ?? 0) * 100);
        const tag = `${translated} ${pct}%`;

        nextCaptions.push({ label: translated, score: pct });

        const x = Math.max(0, box.originX);
        const y = Math.max(0, box.originY);
        const w = Math.min(sourceWidth - x, box.width);
        const h = Math.min(sourceHeight - y, box.height);

        // Tactical yellow bounding box
        ctx.strokeStyle = BOX_YELLOW;
        ctx.lineWidth = lineWidth;
        ctx.strokeRect(x, y, w, h);

        // Crisp ink-on-yellow label tag
        const textWidth = ctx.measureText(tag).width;
        const tagWidth = textWidth + padX * 2;
        const tagHeight = fontSize + padY * 2;
        const tagY = y >= tagHeight + 2 ? y - tagHeight : y;

        ctx.fillStyle = BOX_YELLOW;
        ctx.fillRect(x, tagY, tagWidth, tagHeight);

        ctx.fillStyle = LABEL_INK;
        ctx.fillText(tag, x + padX, tagY + padY);
      }

      setCaptions(nextCaptions);
      speakCaptions(nextCaptions);
    },
    [speakCaptions],
  );

  const ensureDetector = useCallback(async (neededMode: 'IMAGE' | 'VIDEO'): Promise<ObjectDetector> => {
    if (detectorRef.current) {
      if (runningModeRef.current !== neededMode) {
        await detectorRef.current.setOptions({ runningMode: neededMode });
        runningModeRef.current = neededMode;
      }
      return detectorRef.current;
    }

    const vision = await import('@mediapipe/tasks-vision');
    const fileset = await vision.FilesetResolver.forVisionTasks(VISION_DEMO_CONFIG.wasmBasePath);

    try {
      const detector = await vision.ObjectDetector.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: VISION_DEMO_CONFIG.modelAssetPath,
          delegate: 'GPU',
        },
        scoreThreshold: VISION_DEMO_CONFIG.scoreThreshold,
        maxResults: VISION_DEMO_CONFIG.maxResults,
        runningMode: neededMode,
      });
      detectorRef.current = detector;
      runningModeRef.current = neededMode;
      return detector;
    } catch {
      // Fallback cleanly to CPU delegate if GPU delegate is unavailable
      const detector = await vision.ObjectDetector.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: VISION_DEMO_CONFIG.modelAssetPath,
          delegate: 'CPU',
        },
        scoreThreshold: VISION_DEMO_CONFIG.scoreThreshold,
        maxResults: VISION_DEMO_CONFIG.maxResults,
        runningMode: neededMode,
      });
      detectorRef.current = detector;
      runningModeRef.current = neededMode;
      return detector;
    }
  }, []);

  const runVideoLoop = useCallback(() => {
    const tick = () => {
      if (!mountedRef.current || !streamRef.current) return;

      const video = videoRef.current;
      const detector = detectorRef.current;

      if (
        video &&
        detector &&
        video.readyState >= 2 &&
        video.videoWidth > 0 &&
        video.currentTime !== lastVideoTimeRef.current
      ) {
        lastVideoTimeRef.current = video.currentTime;
        try {
          const result = detector.detectForVideo(video, performance.now());
          drawDetections(result.detections ?? [], video.videoWidth, video.videoHeight);
        } catch {
          // Skip transient frame errors cleanly without crashing loop
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [drawDetections]);

  const handleStartCamera = useCallback(async () => {
    trackEvent('demo_start', { action: 'camera' });
    setErrorMessage('');
    setShowSampleNotice(false);
    setSelectedSample(null);

    const supportError = getCameraSupportError();
    if (supportError) {
      setMode('error');
      setErrorMessage(supportError);
      return;
    }

    stopCamera();
    setMode('loading-model');
    setStatusMessage('Loading EfficientDet-Lite on your device and asking for camera access...');

    try {
      const [detector, stream] = await Promise.all([
        ensureDetector('VIDEO'),
        navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        }),
      ]);

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      detectorRef.current = detector;
      streamRef.current = stream;

      const video = videoRef.current;
      if (!video) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setMode('error');
        setErrorMessage('Video preview is unavailable.');
        return;
      }

      video.srcObject = stream;
      await video.play();

      setMode('camera');
      setStatusMessage('Camera active on your device. Point it at everyday objects.');
      lastVideoTimeRef.current = -1;
      runVideoLoop();
    } catch (err) {
      stopCamera();
      const errName = err instanceof Error ? err.name : '';
      const isCameraErr =
        errName === 'NotAllowedError' ||
        errName === 'PermissionDeniedError' ||
        errName === 'NotFoundError' ||
        errName === 'DevicesNotFoundError' ||
        errName === 'NotReadableError' ||
        errName === 'TrackStartError';

      setMode('error');
      setErrorMessage(
        isCameraErr
          ? describeCameraError(err)
          : 'Could not load the EfficientDet-Lite model. Check your internet connection and try again.',
      );
    }
  }, [ensureDetector, runVideoLoop, stopCamera]);

  const handleSamplePhotoClick = useCallback(() => {
    trackEvent('demo_start', { action: 'sample' });
    setErrorMessage('');
    stopCamera();

    if (VISION_DEMO_CONFIG.samplePhotos.length === 0) {
      setSelectedSample(null);
      setShowSampleNotice(true);
      setMode('idle');
      setStatusMessage('No sample photos have been supplied yet.');
      return;
    }

    const first = VISION_DEMO_CONFIG.samplePhotos[0];
    if (first) {
      setSelectedSample(first);
      setShowSampleNotice(false);
    }
  }, [stopCamera]);

  const detectOnSelectedSample = useCallback(async () => {
    const img = sampleImgRef.current;
    if (!img || !selectedSample || img.naturalWidth === 0) return;

    setErrorMessage('');
    setMode('loading-model');
    setStatusMessage('Loading EfficientDet-Lite and scanning photo on your device...');

    try {
      const detector = await ensureDetector('IMAGE');
      if (!mountedRef.current) return;
      const result = detector.detect(img);
      drawDetections(result.detections ?? [], img.naturalWidth, img.naturalHeight);
      setMode('sample');
      setStatusMessage(`Scanned "${selectedSample.label}" on your device.`);
    } catch {
      if (!mountedRef.current) return;
      setMode('error');
      setErrorMessage(
        'Could not load the EfficientDet-Lite model to scan this photo. Check your connection and retry.',
      );
    }
  }, [drawDetections, ensureDetector, selectedSample]);

  // Stop camera automatically when visitor leaves this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting && streamRef.current) {
          stopCamera('Camera stopped because you scrolled away from this section.');
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef, stopCamera]);

  // Stop camera automatically when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && streamRef.current) {
        stopCamera('Camera stopped because the tab was hidden.');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [stopCamera]);

  // Full cleanup on unmount
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopCamera();
      detectorRef.current?.close();
      detectorRef.current = null;
    };
  }, [stopCamera]);

  // Re-run detection immediately when language changes on a sample photo
  useEffect(() => {
    if (mode === 'sample' && selectedSample) {
      void detectOnSelectedSample();
    }
  }, [language, mode, selectedSample, detectOnSelectedSample]);

  const uniqueCaptions = Array.from(
    captions.reduce<Map<string, number>>((map, item) => {
      const prev = map.get(item.label) ?? 0;
      if (item.score > prev) map.set(item.label, item.score);
      return map;
    }, new Map()),
  );

  return (
    <div className="space-y-5">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {mode === 'camera' ? (
            <button
              type="button"
              onClick={() => stopCamera('Camera stopped.')}
              className="btn-secondary"
            >
              <CameraOff className="h-4 w-4" aria-hidden="true" />
              <span>{VISION_DEMO_CONFIG.stopLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleStartCamera()}
              disabled={mode === 'loading-model'}
              className="btn-primary"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>
                {mode === 'loading-model' ? 'Loading...' : VISION_DEMO_CONFIG.cameraLabel}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSamplePhotoClick}
            disabled={mode === 'loading-model'}
            className="btn-secondary"
          >
            <ImageIcon className="h-4 w-4" aria-hidden="true" />
            <span>{VISION_DEMO_CONFIG.sampleLabel}</span>
          </button>
        </div>

        {/* Language + optional speech controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Caption and speech language"
            className="inline-flex rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[40px] rounded-[4px] px-3 text-sm font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`min-h-[40px] rounded-[4px] px-3 text-sm font-semibold transition-colors ${
                language === 'hi'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSpeakEnabled((prev) => !prev)}
            disabled={!speechAvailable}
            aria-pressed={speakEnabled}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--ink)] hover:border-[var(--blue)] disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {speakEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
            )}
            <span>
              {!speechAvailable
                ? 'Speech unsupported'
                : speakEnabled
                  ? 'Speech on'
                  : 'Speech off'}
            </span>
          </button>
        </div>
      </div>

      {/* Sample photo picker (only shown when supplied photos exist) */}
      {VISION_DEMO_CONFIG.samplePhotos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <span className="text-[var(--ink-muted)]">Sample photos:</span>
          {VISION_DEMO_CONFIG.samplePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => {
                stopCamera();
                setSelectedSample(photo);
                setShowSampleNotice(false);
              }}
              className={`min-h-[36px] rounded-[var(--radius-sm)] border px-3 font-medium transition-colors ${
                selectedSample?.id === photo.id
                  ? 'border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--blue)]'
                  : 'border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--blue)]'
              }`}
            >
              {photo.label}
            </button>
          ))}
        </div>
      )}

      {/* Viewport */}
      <div className="vf-frame relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-subtle)] sm:aspect-[16/9]">
        <ViewfinderCorners />

        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          className={`h-full w-full object-contain bg-[#12161C] ${
            mode === 'camera' ? 'block' : 'hidden'
          }`}
        />

        {selectedSample && (
          <img
            ref={sampleImgRef}
            src={selectedSample.src}
            alt={selectedSample.alt}
            onLoad={() => void detectOnSelectedSample()}
            className="h-full w-full object-contain"
          />
        )}

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain ${
            mode === 'camera' || mode === 'sample' ? 'block' : 'hidden'
          }`}
        />

        {mode !== 'camera' && !selectedSample && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="max-w-[46ch] text-base font-medium text-[var(--ink)]">
              {showSampleNotice
                ? 'No sample photos have been supplied yet. Add photos in the demo data file or tap "Use my camera".'
                : statusMessage}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {VISION_DEMO_CONFIG.privacyDetail}
            </p>
          </div>
        )}
      </div>

      {/* Error banner */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Always-visible captions bar */}
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-1.5 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-baseline sm:justify-between"
      >
        <p className="text-sm font-semibold text-[var(--ink)]">
          Captions{' '}
          <span className="font-normal text-[var(--ink-muted)]">
            ({language === 'hi' ? 'हिन्दी' : 'English'})
          </span>
        </p>
        <p className="text-base text-[var(--ink-secondary)]">
          {uniqueCaptions.length > 0
            ? uniqueCaptions.map(([label, score]) => `${label} (${score}%)`).join(' · ')
            : mode === 'camera' || mode === 'sample'
              ? language === 'hi'
                ? 'अभी कोई वस्तु नहीं मिली।'
                : 'No objects detected yet.'
              : statusMessage}
        </p>
      </div>
    </div>
  );
}
