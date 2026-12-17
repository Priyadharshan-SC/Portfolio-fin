import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const ResponsiveOrthoCamera = () => {
  const { camera, size } = useThree();

  useEffect(() => {
    const ortho = camera as THREE.OrthographicCamera;
    if (!ortho.isOrthographicCamera) return;

    const aspect = size.width / Math.max(1, size.height);
    const targetW = 11.1;
    const targetH = 5.55;

    let halfW = targetW / 2;
    let halfH = targetH / 2;

    if (aspect > targetW / targetH) {
      halfW = halfH * aspect;
    } else {
      halfH = halfW / aspect;
    }

    ortho.left = -halfW;
    ortho.right = halfW;
    ortho.top = halfH;
    ortho.bottom = -halfH;
    ortho.near = 0.1;
    ortho.far = 50;
    ortho.position.set(0, -0.25, 12);
    ortho.lookAt(0, -0.25, 0);
    ortho.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
};

const HeroModel = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const invalidate = useThree(state => state.invalidate);
  const gltf = useGLTF('/assets/Hero.glb');
  const rootRef = useRef<THREE.Group>(null);

  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const portraitLoadedRef = useRef(false);
  const portraitMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const canvasTexRef = useRef<THREE.CanvasTexture | null>(null);
  const scanPctRef = useRef(24);
  const verifiedRef = useRef(false);

  // Clone scene safely so React strict-mode mounts never mutate cached GLTF materials directly
  const sceneData = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const monitor = cloned.getObjectByName('Monitor');
    const watch = cloned.getObjectByName('Watch');
    const player = cloned.getObjectByName('Player');
    const tape = cloned.getObjectByName('Tape');

    // Leave clearance for the player and tape to float independently.
    if (tape) tape.position.x += 0.24;
    if (player) player.position.y += 0.08;

    const pixels: THREE.Object3D[] = [];
    let screenMesh: THREE.Mesh | null = null;
    if (monitor) {
      monitor.traverse((obj) => {
        if (obj.name === 'Pixel') pixels.push(obj);
        if (obj.name === 'Screen' && (obj as THREE.Mesh).isMesh) {
          screenMesh = obj as THREE.Mesh;
        }
      });
    }

    const baseTransforms = {
      watch: watch ? { pos: watch.position.clone(), rot: watch.rotation.clone() } : null,
      player: player ? { pos: player.position.clone(), rot: player.rotation.clone() } : null,
      tape: tape ? { pos: tape.position.clone(), rot: tape.rotation.clone() } : null,
    };

    return {
      cloned,
      watch,
      player,
      tape,
      pixels,
      screenMesh: screenMesh as THREE.Mesh | null,
      baseTransforms,
    };
  }, [gltf.scene]);

  // Setup CanvasTexture matching Screen planar UVs (3.28 x 2.24)
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1312;
    canvas.height = 896;
    canvasElRef.current = canvas;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = true;
    canvasTexRef.current = tex;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/crt-portrait.jpg';
    img.onload = () => {
      portraitImgRef.current = img;
      portraitLoadedRef.current = true;
      invalidate();
    };

    return () => {
      img.onload = null;
      portraitMatRef.current?.dispose();
      portraitMatRef.current = null;
      tex.dispose();
    };
  }, [invalidate]);

  // Paint 3.28:2.24 CRT portrait + subtle scanlines + live neon green HUD bounding reticle
  const paintScreenCanvas = (pct: number, locked: boolean) => {
    const canvas = canvasElRef.current;
    const tex = canvasTexRef.current;
    const img = portraitImgRef.current;
    if (!canvas || !tex || !img) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, 0, 0, W, H);

    // Subtle dark phosphor contrast & scanlines
    ctx.fillStyle = 'rgba(8, 22, 24, 0.14)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.13)';
    for (let y = 0; y < H; y += 6) {
      ctx.fillRect(0, y, W, 2);
    }

    // Neon green (#C4FF55) YOLO bounding box around Priyadharshan's head & upper shoulders
    const bx = 350;
    const by = 115;
    const bw = 610;
    const bh = 665;
    ctx.strokeStyle = 'rgba(196, 255, 85, 0.9)';
    ctx.lineWidth = 4;
    ctx.strokeRect(bx, by, bw, bh);

    // Top-right label inside bounding frame
    ctx.fillStyle = '#15171C';
    ctx.fillRect(bx + bw - 295, by - 36, 295, 36);
    ctx.fillStyle = '#C4FF55';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('PRIYADHARSHAN S', bx + bw - 280, by - 11);

    // Sweeping laser scan beam while scanning
    if (!locked) {
      const scanY = (pct / 100) * H;
      ctx.fillStyle = '#C4FF55';
      ctx.fillRect(0, scanY - 3, W, 6);
    }

    // Bottom status bar on screen
    ctx.fillStyle = locked ? '#C4FF55' : 'rgba(21, 23, 28, 0.88)';
    ctx.fillRect(bx, by + bh - 44, locked ? 300 : bw, 44);
    ctx.fillStyle = locked ? '#15171C' : '#C4FF55';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(
      locked ? '✓ ENGINEER' : `SCANNING SUBJECT... ${Math.round(pct)}%`,
      bx + 16,
      by + bh - 14
    );

    tex.needsUpdate = true;
  };

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);

    // Ensure portrait material activates once image completes async load
    if (
      portraitLoadedRef.current &&
      sceneData.screenMesh &&
      canvasTexRef.current &&
      sceneData.screenMesh.material !== portraitMatRef.current
    ) {
      sceneData.pixels.forEach((p) => {
        p.visible = false;
      });
      paintScreenCanvas(scanPctRef.current, verifiedRef.current);
      if (!portraitMatRef.current) {
        portraitMatRef.current = new THREE.MeshBasicMaterial({
          map: canvasTexRef.current,
          color: 0xffffff,
          toneMapped: false,
        });
      }
      sceneData.screenMesh.material = portraitMatRef.current;
    }

    if (portraitLoadedRef.current && !verifiedRef.current) {
      scanPctRef.current = reducedMotion ? 100 : Math.min(100, scanPctRef.current + dt * 58);
      verifiedRef.current = scanPctRef.current >= 100;
      paintScreenCanvas(scanPctRef.current, verifiedRef.current);
    }

    // Mouse-following gentle 3D parallax + peripheral floating motion (disabled when reducedMotion)
    if (!reducedMotion) {
      if (rootRef.current) {
        const targetRotY = state.pointer.x * 0.065;
        const targetRotX = -state.pointer.y * 0.045;
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          Math.min(1, dt * 5)
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          Math.min(1, dt * 5)
        );
      }

      const t = state.clock.elapsedTime;
      const { watch, player, tape, baseTransforms } = sceneData;
      if (watch && baseTransforms.watch && watch.visible) {
        watch.position.y = baseTransforms.watch.pos.y + Math.sin(t * 1.15) * 0.12;
        watch.rotation.z = baseTransforms.watch.rot.z + Math.cos(t * 0.9) * 0.03;
      }
      if (player && baseTransforms.player && player.visible) {
        player.position.y = baseTransforms.player.pos.y + Math.sin(t * 1.0 + 1.4) * 0.09;
        player.rotation.z = baseTransforms.player.rot.z + Math.sin(t * 0.85) * 0.025;
      }
      if (tape && baseTransforms.tape && tape.visible) {
        tape.position.y = baseTransforms.tape.pos.y + Math.sin(t * 1.25 + 2.7) * 0.1;
        tape.rotation.z = baseTransforms.tape.rot.z + Math.cos(t * 1.05) * 0.035;
      }
    }
  });

  const handlePointerClick = (e: ThreeEvent<MouseEvent>) => {
    const name = e.object.name || '';
    if (name === 'Screen' || name === 'Pixel' || name.startsWith('Monitor')) {
      e.stopPropagation();
      scanPctRef.current = 0;
      verifiedRef.current = false;
      invalidate();
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    const name = e.object.name || '';
    if (name === 'Screen' || name === 'Pixel' || name.startsWith('Monitor')) {
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
  };

  return (
    <group ref={rootRef}>
      <primitive
        object={sceneData.cloned}
        onClick={handlePointerClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />
    </group>
  );
};

// Error Boundary guaranteeing graceful Preview.png static fallback if WebGL initialization fails
class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const HeroCanvas3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) obs.observe(containerRef.current);

    return () => {
      mq.removeEventListener('change', onMq);
      obs.disconnect();
      document.body.style.cursor = 'auto';
    };
  }, []);

  const staticFallback = (
    <div className="w-full h-full flex items-center justify-center">
      <img
        src="/assets/Preview.png"
        alt="Retro computer, watch, cassette player and tape"
        className="w-full max-w-5xl h-auto object-contain rounded-2xl"
      />
    </div>
  );

  return (
    <div ref={containerRef} className="hero-stage">
      <WebGLErrorBoundary fallback={staticFallback}>
        <Suspense fallback={staticFallback}>
          <Canvas
            orthographic
            dpr={[1, 2]}
            frameloop={inView && !reducedMotion ? 'always' : 'demand'}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            className="w-full h-full"
          >
            <ResponsiveOrthoCamera />
            <hemisphereLight args={['#ffffff', '#4a98c8', 1.15]} />
            <directionalLight position={[-5, 7, 8]} intensity={1.75} color="#fffcf5" />
            <directionalLight position={[4, 2, 6]} intensity={0.45} color="#dff2ff" />

            <HeroModel
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
};

