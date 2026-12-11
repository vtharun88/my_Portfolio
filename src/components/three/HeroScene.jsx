import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.28, 'rgba(130, 215, 255, 0.85)');
  gradient.addColorStop(0.6, 'rgba(59, 130, 246, 0.25)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function createStudioEnvironment(renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05070c);

  const panelGeo = new THREE.PlaneGeometry(8, 8);
  const bluePanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, side: THREE.DoubleSide })
  );
  bluePanel.position.set(5, 4, 4);
  bluePanel.lookAt(0, 0, 0);

  const cyanPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide })
  );
  cyanPanel.position.set(-5, 2, -3);
  cyanPanel.lookAt(0, 0, 0);

  const purplePanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0x8b5cf6, side: THREE.DoubleSide })
  );
  purplePanel.position.set(0, -5, 3);
  purplePanel.lookAt(0, 0, 0);

  envScene.add(bluePanel, cyanPanel, purplePanel);
  const renderTarget = pmremGenerator.fromScene(envScene, 0.04);
  panelGeo.dispose();
  bluePanel.material.dispose();
  cyanPanel.material.dispose();
  purplePanel.material.dispose();
  pmremGenerator.dispose();
  return renderTarget;
}

export default function HeroScene() {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglFailed(true);
        return;
      }

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    const envTarget = createStudioEnvironment(renderer);
    scene.environment = envTarget.texture;

    // Atmospheric lights
    const ambientLight = new THREE.AmbientLight(0x93c5fd, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimCyan = new THREE.PointLight(0x22d3ee, 4.5, 14);
    rimCyan.position.set(-3.5, 2.2, 2.5);
    scene.add(rimCyan);

    const rimPurple = new THREE.PointLight(0x8b5cf6, 4.0, 14);
    rimPurple.position.set(3.2, -2.5, 2.0);
    scene.add(rimPurple);

    // Core group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Metallic faceted inner core
    const innerGeo = new THREE.IcosahedronGeometry(0.98, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x102a5c,
      emissiveIntensity: 0.42,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Wireframe outer geometric cage
    const cageGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x4f8cff,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    // 3. Vertex nodes on cage
    const glowTexture = createGlowTexture();
    const nodeMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTexture,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cagePoints = new THREE.Points(cageGeo, nodeMat);
    coreGroup.add(cagePoints);

    // 4. Orbital precision rings
    const ringGeo1 = new THREE.TorusGeometry(1.86, 0.011, 16, 128);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.7,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.72,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.22, 0.008, 16, 128);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, 0.3);
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.55, 0.005, 12, 128);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.24,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI * 0.48, -Math.PI * 0.2, 0);
    coreGroup.add(ring3);

    // 5. Surrounding particle halo
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.9 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    haloGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const haloMat = new THREE.PointsMaterial({
      size: 0.09,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleHalo = new THREE.Points(haloGeo, haloMat);
    scene.add(particleHalo);

    // Pointer interaction
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const drag = { active: false, lastX: 0, lastY: 0, rotX: 0, rotY: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));

      if (drag.active) {
        drag.rotY += (e.clientX - drag.lastX) * 0.008;
        drag.rotX += (e.clientY - drag.lastY) * 0.008;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
      }
    };

    const handlePointerDown = (e) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    };

    const handlePointerUp = () => {
      drag.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        coreGroup.position.y = Math.sin(t * 0.9) * 0.14;
        innerCore.rotation.y = t * 0.24;
        innerCore.rotation.x = t * 0.14;
        cageMesh.rotation.y = -t * 0.14;
        cageMesh.rotation.z = t * 0.08;
        cagePoints.rotation.copy(cageMesh.rotation);

        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.18;
        ring3.rotation.y = t * 0.12;
        particleHalo.rotation.y = t * 0.045;
        particleHalo.rotation.x = Math.sin(t * 0.2) * 0.08;
      }

      coreGroup.rotation.y = pointer.x * 0.42 + drag.rotY;
      coreGroup.rotation.x = -pointer.y * 0.32 + drag.rotX;

      camera.position.x = pointer.x * 0.22;
      camera.position.y = pointer.y * 0.16;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      renderFrame();
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);

      innerGeo.dispose();
      innerMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      nodeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      glowTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-canvas-wrap" aria-hidden="true">
      {webglFailed ? (
        <div className="hero-fallback-core">
          <div className="fallback-ring fallback-ring-1" />
          <div className="fallback-ring fallback-ring-2" />
          <div className="fallback-poly" />
        </div>
      ) : (
        <div ref={containerRef} className="hero-canvas-mount" title="Drag or move cursor to inspect 3D core" />
      )}
    </div>
  );
}
