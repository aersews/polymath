import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SCENE_ITEMS, type SceneItemConfig, type SceneItemId } from './sceneItems';
import { BrowserModel, LensModel, PhoneModel, SwatchesModel } from './HeroSceneModels';

interface HeroScene3DProps {
  activeId: SceneItemId | null;
  onActiveChange: (id: SceneItemId | null) => void;
  onSelectService: (item: SceneItemConfig) => void;
  onContextLost: () => void;
  theme: 'light' | 'dark';
}

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

/** Zero-dependency procedural RoomEnvironment so metallic & glass accents reflect crisply. */
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envRT.dispose();
    };
  }, [gl, scene]);

  return null;
}

/** Subtle floating yellow viewfinder frame that smoothly tracks pointer position. */
function PointerViewfinder({
  targetPosRef,
  activeId,
}: {
  targetPosRef: React.MutableRefObject<{ x: number; y: number }>;
  activeId: SceneItemId | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#F2B705',
        transparent: true,
        opacity: 0.5,
        depthTest: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      mat.dispose();
    };
  }, [mat]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    posRef.current.x = THREE.MathUtils.damp(posRef.current.x, targetPosRef.current.x, 12, dt);
    posRef.current.y = THREE.MathUtils.damp(posRef.current.y, targetPosRef.current.y, 12, dt);
    if (groupRef.current) {
      groupRef.current.position.set(posRef.current.x, posRef.current.y, 0.9);
      const targetOpacity = activeId ? 0 : 0.65;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 10, dt);
      groupRef.current.visible = mat.opacity > 0.03;
    }
  });

  const s = 0.24;
  const arm = 0.11;
  const t = 0.022;

  return (
    <group ref={groupRef} renderOrder={9}>
      {[
        [-s, s, 1, -1],
        [s, s, -1, -1],
        [-s, -s, 1, 1],
        [s, -s, -1, 1],
      ].map(([cx, cy, sx, sy], idx) => (
        <group key={idx} position={[cx, cy, 0]}>
          <mesh material={mat} position={[(sx * arm) / 2, 0, 0]} renderOrder={9}>
            <boxGeometry args={[arm, t, 0.01]} />
          </mesh>
          <mesh material={mat} position={[0, (sy * arm) / 2, 0]} renderOrder={9}>
            <boxGeometry args={[t, arm, 0.01]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Smoothly responds to pointer location inside the canvas viewport. */
function SceneRig({
  activeId,
  onActiveChange,
  onSelectService,
  pointerWorldRef,
  userInteractedRef,
}: {
  activeId: SceneItemId | null;
  onActiveChange: (id: SceneItemId | null) => void;
  onSelectService: (item: SceneItemConfig) => void;
  pointerWorldRef: React.MutableRefObject<{ x: number; y: number }>;
  userInteractedRef: React.MutableRefObject<boolean>;
}) {
  const { viewport } = useThree();

  useFrame((state) => {
    if (userInteractedRef.current) {
      pointerWorldRef.current.x = (state.pointer.x * viewport.width) / 2;
      pointerWorldRef.current.y = (state.pointer.y * viewport.height) / 2;
    }
  });

  const handleActivate = (id: SceneItemId) => {
    userInteractedRef.current = true;
    onActiveChange(id);
  };

  const handleSelect = (item: SceneItemConfig) => {
    userInteractedRef.current = true;
    onActiveChange(item.id);
    onSelectService(item);
  };

  return (
    <>
      <PhoneModel
        config={SCENE_ITEMS[0]!}
        isActive={activeId === 'apps'}
        onActivate={handleActivate}
        onSelect={handleSelect}
      />
      <BrowserModel
        config={SCENE_ITEMS[1]!}
        isActive={activeId === 'websites'}
        onActivate={handleActivate}
        onSelect={handleSelect}
      />
      <LensModel
        config={SCENE_ITEMS[2]!}
        isActive={activeId === 'ai'}
        onActivate={handleActivate}
        onSelect={handleSelect}
      />
      <SwatchesModel
        config={SCENE_ITEMS[3]!}
        isActive={activeId === 'design'}
        onActivate={handleActivate}
        onSelect={handleSelect}
      />
      <PointerViewfinder targetPosRef={pointerWorldRef} activeId={activeId} />
    </>
  );
}

export default function HeroScene3D({
  activeId,
  onActiveChange,
  onSelectService,
  onContextLost,
  theme,
}: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerWorldRef = useRef({ x: 0, y: 0 });
  const userInteractedRef = useRef(false);
  const sweepDoneRef = useRef(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  // Pause rendering whenever scrolled off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause rendering when tab is hidden and reset cursor on unmount
  useEffect(() => {
    const onVisibility = () => {
      setPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.body.style.cursor = '';
    };
  }, []);

  // Without user input, move viewfinder ONCE across the 4 objects and stop
  useEffect(() => {
    if (sweepDoneRef.current || !inView) return;
    const sequence: Array<SceneItemId | null> = ['apps', 'websites', 'ai', 'design', null];
    const stepMs = 700;
    const timers: number[] = [];

    sequence.forEach((id, idx) => {
      const t = window.setTimeout(() => {
        if (userInteractedRef.current) return;
        onActiveChange(id);
        if (idx === sequence.length - 1) {
          sweepDoneRef.current = true;
        }
      }, 350 + idx * stepMs);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [inView, onActiveChange]);

  const bgHex = theme === 'dark' ? '#161C24' : '#EAEFED';
  const activeRendering = inView && pageVisible;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      onPointerMove={() => {
        userInteractedRef.current = true;
        sweepDoneRef.current = true;
      }}
      onPointerLeave={() => {
        if (userInteractedRef.current) {
          onActiveChange(null);
        }
      }}
    >
      <Canvas
        frameloop={activeRendering ? 'always' : 'never'}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        shadows={!isSoftwareGl}
        camera={{ position: [0, 0, 5.4], fov: 40, near: 0.1, far: 40 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            onContextLost();
          };
          canvas.addEventListener('webglcontextlost', handleLost, { once: true });
        }}
        style={{ width: '100%', height: '100%', display: 'block', touchAction: 'manipulation' }}
      >
        <color attach="background" args={[bgHex]} />
        <StudioEnvironment />

        {/* Warm key / cool fill studio lighting rig */}
        <hemisphereLight args={['#DDE8F8', '#C9C4BA', theme === 'dark' ? 0.65 : 0.95]} />
        <directionalLight
          position={[4.5, 5.5, 6]}
          intensity={theme === 'dark' ? 1.55 : 1.85}
          color="#FFF7EA"
          castShadow={!isSoftwareGl}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
          shadow-normalBias={0.02}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        <directionalLight position={[-4.5, -2.5, 3]} intensity={0.45} color="#CFE0FF" />

        <SceneRig
          activeId={activeId}
          onActiveChange={onActiveChange}
          onSelectService={onSelectService}
          pointerWorldRef={pointerWorldRef}
          userInteractedRef={userInteractedRef}
        />

        {!isSoftwareGl && (
          <ContactShadows
            position={[0, -1.78, -0.2]}
            opacity={theme === 'dark' ? 0.35 : 0.24}
            scale={7}
            blur={2.2}
            far={3.5}
            frames={1}
          />
        )}
      </Canvas>
    </div>
  );
}
