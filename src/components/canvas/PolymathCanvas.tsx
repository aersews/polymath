import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface PolymathCanvasProps {
  activeDiscipline?: string | null;
  theme?: 'dark' | 'light';
  scrollProgress?: number;
}

export const PolymathCanvas: React.FC<PolymathCanvasProps> = ({
  activeDiscipline = null,
  theme = 'dark',
  scrollProgress = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const isReducedMotion = useRef(false);

  useEffect(() => {
    // Check reduced motion
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      isReducedMotion.current = mediaQuery.matches;
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect WebGL support
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    let animationFrameId: number;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const isDark = theme === 'dark';
    
    // Atmospheric fog
    scene.fog = new THREE.FogExp2(isDark ? 0x0a0a0c : 0xfbfbfa, 0.022);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(isDark ? 0x0a0a0c : 0xfbfbfa, 0);

    // Clear any previous canvas
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(isDark ? 0xffffff : 0x222222, isDark ? 0.8 : 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd97706, 2.5, 50);
    pointLight.position.set(10, 15, 15);
    scene.add(pointLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 1.8, 40);
    blueLight.position.set(-15, -10, 10);
    scene.add(blueLight);

    // Master Universe Group
    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    // 1. Central Polyhedron (The Polymath Core)
    const coreGeometry = new THREE.IcosahedronGeometry(4.2, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x24242e : 0xe2e2dc,
      roughness: 0.25,
      metalness: 0.75,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    universeGroup.add(coreMesh);

    // Wireframe overlay for technical aesthetic
    const wireframeGeometry = new THREE.IcosahedronGeometry(4.25, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0xf59e0b : 0xb45309,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.35 : 0.45,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    universeGroup.add(wireframeMesh);

    // 2. Concentric Delicate Orbital Rings
    const ringGroup = new THREE.Group();
    universeGroup.add(ringGroup);

    const ringRadii = [7.5, 11.0, 15.0];
    const rings: THREE.LineLoop[] = [];

    ringRadii.forEach((radius, idx) => {
      const ringGeom = new THREE.BufferGeometry();
      const points: THREE.Vector3[] = [];
      const segments = 96;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
      }
      ringGeom.setFromPoints(points);

      const ringMat = new THREE.LineBasicMaterial({
        color: isDark ? (idx === 0 ? 0xf59e0b : 0x525260) : (idx === 0 ? 0xb45309 : 0xa1a1aa),
        transparent: true,
        opacity: isDark ? 0.25 + idx * 0.1 : 0.35,
        linewidth: 1,
      });

      const ring = new THREE.LineLoop(ringGeom, ringMat);
      ring.rotation.x = Math.PI / 3 + idx * 0.4;
      ring.rotation.y = idx * 0.6;
      ringGroup.add(ring);
      rings.push(ring);
    });

    // 3. Discipline Constellation Nodes (AI, CODE, DESIGN, RESEARCH, CREATE, EXPLORE, BUILD)
    const nodeData = [
      { name: 'AI', color: 0xf59e0b, pos: [7.5, 3.5, 2.5] },
      { name: 'CODE', color: 0x3b82f6, pos: [-8.0, 4.0, -3.0] },
      { name: 'DESIGN', color: 0xec4899, pos: [5.0, -7.0, 4.0] },
      { name: 'RESEARCH', color: 0x10b981, pos: [-7.0, -6.0, 2.0] },
      { name: 'CREATE', color: 0xef4444, pos: [0.0, 9.5, -4.0] },
      { name: 'EXPLORE', color: 0x8b5cf6, pos: [-4.0, 8.0, 5.0] },
      { name: 'BUILD', color: 0x06b6d4, pos: [9.0, -2.0, -5.0] },
    ];

    const nodesGroup = new THREE.Group();
    universeGroup.add(nodesGroup);

    const nodeMeshes: THREE.Mesh[] = [];
    nodeData.forEach((item) => {
      const nodeGeom = new THREE.OctahedronGeometry(0.75, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: item.color,
        emissive: item.color,
        emissiveIntensity: isDark ? 0.4 : 0.2,
        roughness: 0.3,
        metalness: 0.6,
      });
      const node = new THREE.Mesh(nodeGeom, nodeMat);
      node.position.set(item.pos[0], item.pos[1], item.pos[2]);
      nodesGroup.add(node);
      nodeMeshes.push(node);
    });

    // 4. Cosmic Particle Dust Field
    const particleCount = 750;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 6 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      particleScales[i] = Math.random() * 0.5 + 0.5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('scale', new THREE.BufferAttribute(particleScales, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: isDark ? 0xd4d4d8 : 0x71717a,
      size: 0.12,
      transparent: true,
      opacity: isDark ? 0.5 : 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    universeGroup.add(particles);

    // Mouse Interaction Target
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      mouseX = (event.clientX - halfW) / halfW;
      mouseY = (event.clientY - halfH) / halfH;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      if (!isReducedMotion.current) {
        // Core rotation
        coreMesh.rotation.x += delta * 0.15;
        coreMesh.rotation.y += delta * 0.22;
        wireframeMesh.rotation.x += delta * 0.15;
        wireframeMesh.rotation.y += delta * 0.22;

        // Pulse scale subtly
        const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.03;
        coreMesh.scale.set(pulse, pulse, pulse);
        wireframeMesh.scale.set(pulse, pulse, pulse);

        // Orbit rotation
        rings.forEach((ring, idx) => {
          ring.rotation.z += delta * (0.05 * (idx + 1));
          ring.rotation.y += delta * 0.03;
        });

        // Nodes self-spin & orbital bobbing
        nodeMeshes.forEach((node, idx) => {
          node.rotation.x += delta * 0.8;
          node.rotation.y += delta * 0.6;
          node.position.y += Math.sin(elapsedTime * 2 + idx) * 0.006;
        });

        // Particles rotation
        particles.rotation.y = elapsedTime * 0.02;
        particles.rotation.x = elapsedTime * 0.01;
      }

      // Parallax camera movement based on mouse and scroll
      universeGroup.rotation.y = targetX * 0.45;
      universeGroup.rotation.x = -targetY * 0.35;

      // Scroll depth transformation
      const scrollOffset = (window.scrollY || 0) * 0.003;
      universeGroup.position.y = -scrollOffset * 2.5;
      universeGroup.position.z = Math.sin(scrollOffset) * 2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-85 transition-opacity duration-700"
      aria-hidden="true"
      id="polymath-3d-universe"
    >
      {!hasWebGL && (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/10 via-blue-500/5 to-transparent blur-3xl" />
        </div>
      )}
    </div>
  );
};
