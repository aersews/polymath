import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { SceneItemConfig } from './sceneItems';

// Reusable scratch colors to avoid per-frame allocations
const _tempColor = new THREE.Color();

interface MaterialTrack {
  material: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
  clayColor: THREE.Color;
  activeColor: THREE.Color;
  clayRoughness: number;
  activeRoughness: number;
  clayMetalness: number;
  activeMetalness: number;
}

function makeRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function useTrackedMaterial(
  clayHex: string,
  activeHex: string,
  clayRoughness: number,
  activeRoughness: number,
  clayMetalness: number,
  activeMetalness: number,
  physical = false,
): MaterialTrack {
  const track = useMemo<MaterialTrack>(() => {
    const material = physical
      ? new THREE.MeshPhysicalMaterial({
          color: clayHex,
          roughness: clayRoughness,
          metalness: clayMetalness,
          clearcoat: 0.65,
          clearcoatRoughness: 0.14,
        })
      : new THREE.MeshStandardMaterial({
          color: clayHex,
          roughness: clayRoughness,
          metalness: clayMetalness,
        });

    return {
      material,
      clayColor: new THREE.Color(clayHex),
      activeColor: new THREE.Color(activeHex),
      clayRoughness,
      activeRoughness,
      clayMetalness,
      activeMetalness,
    };
  }, [activeHex, activeMetalness, activeRoughness, clayHex, clayMetalness, clayRoughness, physical]);

  useEffect(() => {
    return () => {
      track.material.dispose();
    };
  }, [track]);

  return track;
}

function applyMix(tracks: MaterialTrack[], mix: number): void {
  for (let i = 0; i < tracks.length; i++) {
    const t = tracks[i];
    if (!t) continue;
    _tempColor.copy(t.clayColor).lerp(t.activeColor, mix);
    t.material.color.copy(_tempColor);
    t.material.roughness = THREE.MathUtils.lerp(t.clayRoughness, t.activeRoughness, mix);
    t.material.metalness = THREE.MathUtils.lerp(t.clayMetalness, t.activeMetalness, mix);
  }
}

/** Sharp 3D yellow corner brackets forming a detection box around an active object. */
function DetectionBrackets({
  size,
  visible,
  label,
}: {
  size: readonly [number, number, number];
  visible: boolean;
  label: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(0.92);
  const opacityRef = useRef(0);

  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#F2B705',
        transparent: true,
        opacity: 0,
        depthTest: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      mat.dispose();
    };
  }, [mat]);

  const hw = size[0] / 2;
  const hh = size[1] / 2;
  const arm = 0.24;
  const thick = 0.042;
  const depth = 0.02;
  const z = size[2] / 2 + 0.1;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetOpacity = visible ? 1 : 0;
    const targetScale = visible ? 1 : 1.08;
    opacityRef.current = THREE.MathUtils.damp(opacityRef.current, targetOpacity, 14, dt);
    scaleRef.current = THREE.MathUtils.damp(scaleRef.current, targetScale, 14, dt);
    mat.opacity = opacityRef.current;
    if (groupRef.current) {
      groupRef.current.visible = opacityRef.current > 0.02;
      groupRef.current.scale.setScalar(scaleRef.current);
    }
  });

  const corners: Array<[number, number, number, number]> = [
    [-hw, hh, 1, -1],
    [hw, hh, -1, -1],
    [-hw, -hh, 1, 1],
    [hw, -hh, -1, 1],
  ];

  return (
    <group ref={groupRef} renderOrder={10}>
      {corners.map(([cx, cy, sx, sy], idx) => (
        <group key={idx} position={[cx, cy, z]}>
          <mesh material={mat} position={[(sx * arm) / 2, 0, 0]} renderOrder={10}>
            <boxGeometry args={[arm, thick, depth]} />
          </mesh>
          <mesh material={mat} position={[0, (sy * arm) / 2, 0]} renderOrder={10}>
            <boxGeometry args={[thick, arm, depth]} />
          </mesh>
        </group>
      ))}
      {visible && (
        <Html
          position={[0, hh + 0.24, z]}
          center
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          <span
            style={{
              display: 'inline-block',
              backgroundColor: '#F2B705',
              color: '#12161C',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '12px',
              lineHeight: 1,
              padding: '5px 9px',
              borderRadius: '4px',
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

interface StudioObjectProps {
  config: SceneItemConfig;
  isActive: boolean;
  onActivate: (id: SceneItemConfig['id']) => void;
  onSelect: (config: SceneItemConfig) => void;
}

/** 1. Phone (Apps) — composite 6-part rounded device */
export function PhoneModel({ config, isActive, onActivate, onSelect }: StudioObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mixRef = useRef(0);

  const body = useTrackedMaterial('#C7CED1', '#18202C', 0.85, 0.34, 0.04, 0.65);
  const screen = useTrackedMaterial('#B9C1C6', '#1F3A93', 0.78, 0.2, 0.02, 0.12, true);
  const uiLight = useTrackedMaterial('#D3D8DB', '#F4F6F5', 0.88, 0.45, 0, 0);
  const uiAccent = useTrackedMaterial('#B0B8BD', '#F2B705', 0.86, 0.42, 0, 0.05);

  const tracks = useMemo(() => [body, screen, uiLight, uiAccent], [body, screen, uiLight, uiAccent]);

  const bodyGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.76, 1.32, 0.12), {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  const screenGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.66, 1.18, 0.075), {
      depth: 0.015,
      bevelEnabled: false,
    });
    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      bodyGeo.dispose();
      screenGeo.dispose();
    };
  }, [bodyGeo, screenGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    mixRef.current = THREE.MathUtils.damp(mixRef.current, isActive ? 1 : 0, 9, dt);
    applyMix(tracks, mixRef.current);
    if (groupRef.current) {
      const targetRotY = isActive ? 0.12 : 0.22;
      const targetRotX = isActive ? -0.05 : -0.08;
      const targetZ = isActive ? 0.16 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 8, dt);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 8, dt);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, dt);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onActivate(config.id);
  };
  const handlePointerOut = () => {
    document.body.style.cursor = '';
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(config);
  };

  return (
    <group
      position={[config.position[0], config.position[1], config.position[2]]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <group ref={groupRef} rotation={[-0.08, 0.22, -0.06]}>
        {/* Outer chassis */}
        <mesh geometry={bodyGeo} material={body.material} castShadow receiveShadow />
        {/* Side button */}
        <mesh position={[0.415, 0.18, 0]} material={body.material}>
          <boxGeometry args={[0.03, 0.22, 0.04]} />
        </mesh>
        {/* Screen */}
        <mesh geometry={screenGeo} material={screen.material} position={[0, 0, 0.068]} />
        {/* Subtle UI bars */}
        <mesh material={uiAccent.material} position={[-0.12, 0.28, 0.082]}>
          <boxGeometry args={[0.26, 0.14, 0.012]} />
        </mesh>
        <mesh material={uiLight.material} position={[0, 0.02, 0.082]}>
          <boxGeometry args={[0.46, 0.1, 0.01]} />
        </mesh>
        <mesh material={uiLight.material} position={[-0.05, -0.18, 0.082]}>
          <boxGeometry args={[0.36, 0.1, 0.01]} />
        </mesh>
        {/* Top speaker / camera */}
        <mesh material={body.material} position={[0, 0.5, 0.084]}>
          <boxGeometry args={[0.16, 0.028, 0.012]} />
        </mesh>
      </group>
      <DetectionBrackets size={config.boxSize} visible={isActive} label={config.label} />
    </group>
  );
}

/** 2. Browser Window (Websites) — composite 7-part framed slab */
export function BrowserModel({ config, isActive, onActivate, onSelect }: StudioObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mixRef = useRef(0);

  const frame = useTrackedMaterial('#C7CED1', '#FFFFFF', 0.85, 0.45, 0.04, 0.02);
  const topBar = useTrackedMaterial('#B8C0C5', '#1F3A93', 0.82, 0.4, 0.03, 0.05);
  const dot1 = useTrackedMaterial('#D3D8DB', '#E05A47', 0.82, 0.35, 0, 0);
  const dot2 = useTrackedMaterial('#D3D8DB', '#F2B705', 0.82, 0.35, 0, 0);
  const dot3 = useTrackedMaterial('#D3D8DB', '#2D7D6F', 0.82, 0.35, 0, 0);
  const block = useTrackedMaterial('#B8C0C5', '#D2DBEC', 0.86, 0.6, 0, 0);
  const heroBlock = useTrackedMaterial('#ADB6BC', '#1F3A93', 0.84, 0.48, 0, 0.04);

  const tracks = useMemo(
    () => [frame, topBar, dot1, dot2, dot3, block, heroBlock],
    [block, dot1, dot2, dot3, frame, heroBlock, topBar],
  );

  const slabGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(makeRoundedRectShape(1.42, 0.98, 0.08), {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      slabGeo.dispose();
    };
  }, [slabGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    mixRef.current = THREE.MathUtils.damp(mixRef.current, isActive ? 1 : 0, 9, dt);
    applyMix(tracks, mixRef.current);
    if (groupRef.current) {
      const targetRotY = isActive ? -0.1 : -0.22;
      const targetRotX = isActive ? -0.04 : -0.08;
      const targetZ = isActive ? 0.16 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 8, dt);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 8, dt);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, dt);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onActivate(config.id);
  };
  const handlePointerOut = () => {
    document.body.style.cursor = '';
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(config);
  };

  return (
    <group
      position={[config.position[0], config.position[1], config.position[2]]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <group ref={groupRef} rotation={[-0.08, -0.22, 0.04]}>
        <mesh geometry={slabGeo} material={frame.material} castShadow receiveShadow />
        {/* Top bar */}
        <mesh material={topBar.material} position={[0, 0.36, 0.06]}>
          <boxGeometry args={[1.34, 0.16, 0.018]} />
        </mesh>
        {/* Window dots */}
        <mesh material={dot1.material} position={[-0.55, 0.36, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.015, 16]} />
        </mesh>
        <mesh material={dot2.material} position={[-0.45, 0.36, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.015, 16]} />
        </mesh>
        <mesh material={dot3.material} position={[-0.35, 0.36, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.015, 16]} />
        </mesh>
        {/* Layout blocks */}
        <mesh material={heroBlock.material} position={[-0.28, 0.02, 0.062]}>
          <boxGeometry args={[0.64, 0.34, 0.016]} />
        </mesh>
        <mesh material={block.material} position={[0.36, 0.08, 0.062]}>
          <boxGeometry args={[0.42, 0.22, 0.014]} />
        </mesh>
        <mesh material={block.material} position={[0, -0.28, 0.062]}>
          <boxGeometry args={[1.2, 0.14, 0.014]} />
        </mesh>
      </group>
      <DetectionBrackets size={config.boxSize} visible={isActive} label={config.label} />
    </group>
  );
}

/** 3. Camera Lens (AI) — composite 7-part concentric optical barrel */
export function LensModel({ config, isActive, onActivate, onSelect }: StudioObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mixRef = useRef(0);

  const barrel = useTrackedMaterial('#C7CED1', '#18202C', 0.86, 0.48, 0.05, 0.65);
  const ringAccent = useTrackedMaterial('#B2BBC0', '#1F3A93', 0.82, 0.32, 0.04, 0.45);
  const glass = useTrackedMaterial('#AEB7BD', '#1B2D6E', 0.72, 0.08, 0.06, 0.22, true);
  const indexDot = useTrackedMaterial('#D5DADF', '#F2B705', 0.84, 0.38, 0, 0);

  const tracks = useMemo(
    () => [barrel, ringAccent, glass, indexDot],
    [barrel, glass, indexDot, ringAccent],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    mixRef.current = THREE.MathUtils.damp(mixRef.current, isActive ? 1 : 0, 9, dt);
    applyMix(tracks, mixRef.current);
    if (groupRef.current) {
      const targetRotY = isActive ? 0.14 : 0.28;
      const targetRotX = isActive ? -0.1 : -0.2;
      const targetZ = isActive ? 0.2 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 8, dt);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 8, dt);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, dt);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onActivate(config.id);
  };
  const handlePointerOut = () => {
    document.body.style.cursor = '';
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(config);
  };

  return (
    <group
      position={[config.position[0], config.position[1], config.position[2]]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <group ref={groupRef} rotation={[-0.2, 0.28, 0]}>
        {/* Rear mount */}
        <mesh material={barrel.material} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.46, 0.44, 0.24, 36]} />
        </mesh>
        {/* Main barrel */}
        <mesh material={barrel.material} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]} castShadow receiveShadow>
          <cylinderGeometry args={[0.52, 0.5, 0.28, 40]} />
        </mesh>
        {/* Blue focus accent ring */}
        <mesh material={ringAccent.material} position={[0, 0, 0.14]}>
          <torusGeometry args={[0.5, 0.055, 20, 48]} />
        </mesh>
        {/* Front bezel lip */}
        <mesh material={barrel.material} position={[0, 0, 0.24]}>
          <torusGeometry args={[0.45, 0.06, 20, 48]} />
        </mesh>
        {/* Inner optical ring */}
        <mesh material={ringAccent.material} position={[0, 0, 0.2]}>
          <torusGeometry args={[0.31, 0.024, 16, 40]} />
        </mesh>
        {/* Curved lens glass */}
        <mesh material={glass.material} position={[0, 0, 0.14]} scale={[1, 1, 0.42]}>
          <sphereGeometry args={[0.39, 32, 24]} />
        </mesh>
        {/* Index dot */}
        <mesh material={indexDot.material} position={[0, 0.54, 0.06]}>
          <sphereGeometry args={[0.04, 16, 16]} />
        </mesh>
      </group>
      <DetectionBrackets size={config.boxSize} visible={isActive} label={config.label} />
    </group>
  );
}

/** 4. Colour Swatches (Design) — composite 5-part fanned deck */
export function SwatchesModel({ config, isActive, onActivate, onSelect }: StudioObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fanRef = useRef(0);
  const mixRef = useRef(0);

  const card1 = useTrackedMaterial('#B9C0C5', '#1F3A93', 0.85, 0.55, 0.02, 0);
  const card2 = useTrackedMaterial('#C2C9CD', '#2D7D6F', 0.85, 0.55, 0.02, 0);
  const card3 = useTrackedMaterial('#CBD1D4', '#E05A47', 0.85, 0.55, 0.02, 0);
  const card4 = useTrackedMaterial('#D3D9DC', '#F2B705', 0.85, 0.5, 0.02, 0);
  const pin = useTrackedMaterial('#A8B0B6', '#12161C', 0.72, 0.22, 0.08, 0.88);

  const tracks = useMemo(
    () => [card1, card2, card3, card4, pin],
    [card1, card2, card3, card4, pin],
  );

  const cardGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.46, 0.96, 0.06), {
      depth: 0.042,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    // Shift pivot near bottom-center rivet so cards fan naturally
    geo.translate(0, 0.34, 0);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      cardGeo.dispose();
    };
  }, [cardGeo]);

  const card1Ref = useRef<THREE.Mesh>(null);
  const card2Ref = useRef<THREE.Mesh>(null);
  const card3Ref = useRef<THREE.Mesh>(null);
  const card4Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = isActive ? 1 : 0;
    mixRef.current = THREE.MathUtils.damp(mixRef.current, target, 9, dt);
    fanRef.current = THREE.MathUtils.damp(fanRef.current, target, 8, dt);
    applyMix(tracks, mixRef.current);

    const spread = THREE.MathUtils.lerp(0.24, 0.38, fanRef.current);
    if (card1Ref.current) card1Ref.current.rotation.z = spread * 1.1;
    if (card2Ref.current) card2Ref.current.rotation.z = spread * 0.2;
    if (card3Ref.current) card3Ref.current.rotation.z = -spread * 0.65;
    if (card4Ref.current) card4Ref.current.rotation.z = -spread * 1.45;

    if (groupRef.current) {
      const targetRotY = isActive ? -0.1 : -0.18;
      const targetZ = isActive ? 0.16 : 0;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 8, dt);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 8, dt);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onActivate(config.id);
  };
  const handlePointerOut = () => {
    document.body.style.cursor = '';
  };
  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(config);
  };

  return (
    <group
      position={[config.position[0], config.position[1], config.position[2]]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <group ref={groupRef} position={[0, -0.34, 0]} rotation={[-0.08, -0.18, 0.08]}>
        <mesh ref={card1Ref} geometry={cardGeo} material={card1.material} position={[0, 0, -0.09]} castShadow receiveShadow />
        <mesh ref={card2Ref} geometry={cardGeo} material={card2.material} position={[0, 0, -0.03]} castShadow receiveShadow />
        <mesh ref={card3Ref} geometry={cardGeo} material={card3.material} position={[0, 0, 0.03]} castShadow receiveShadow />
        <mesh ref={card4Ref} geometry={cardGeo} material={card4.material} position={[0, 0, 0.09]} castShadow receiveShadow />
        {/* Pivot rivet pin */}
        <mesh material={pin.material} position={[0, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.25, 20]} />
        </mesh>
      </group>
      <DetectionBrackets size={config.boxSize} visible={isActive} label={config.label} />
    </group>
  );
}
