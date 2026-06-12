import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, AdaptiveDpr, AdaptiveEvents, PerformanceMonitor, BakeShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import NebulaBackground from './NebulaBackground';
import Particles from './Particles';
import HeroModel from './HeroModel';
import FloatingObjects from './FloatingObjects';
import { useMousePosition } from '../lib/useMousePosition';
import type { DeviceTier } from '../lib/useDeviceTier';

// Camera rig that animates along scroll for a cinematic dolly + orbit.
function CameraRig({ scroll, mouse }: { scroll: React.MutableRefObject<number>; mouse: ReturnType<typeof useMousePosition> }) {
  const { camera } = useThree();
  useFrame(() => {
    const s = scroll.current;
    // dolly back and rise as user scrolls
    const targetZ = 8 + s * 6;
    const targetY = s * 3;
    const targetX = Math.sin(s * Math.PI) * 2.5 + mouse.current.tx * 0.6;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(0, targetY * 0.4, 0);
  });
  return null;
}

interface Props {
  scroll: React.MutableRefObject<number>;
  tier: DeviceTier;
  dpr: [number, number];
}

export default function Scene({ scroll, tier, dpr }: Props) {
  const mouse = useMousePosition();
  const declined = useRef(false);

  const particleCount = tier === 'high' ? 3500 : 1200;
  const floatingCount = tier === 'high' ? 14 : 7;

  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{
        antialias: tier === 'high',
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor('#5c1010', 1);
      }}
    >
      <PerformanceMonitor
        onDecline={() => { declined.current = true; }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        <CameraRig scroll={scroll} mouse={mouse} />



        <Suspense fallback={null}>
          {/* HDRI environment lighting for realistic reflections */}
          <Environment preset="night" />
          <NebulaBackground scroll={scroll} />
          <Particles count={particleCount} mouse={mouse} scroll={scroll} />
          <HeroModel mouse={mouse} scroll={scroll} tier={tier} />
          <FloatingObjects count={floatingCount} scroll={scroll} />
        </Suspense>

        {tier === 'high' && <BakeShadows />}

        {/* Postprocessing: bloom, chromatic aberration, vignette */}
        <EffectComposer enableNormalPass={false} multisampling={tier === 'high' ? 4 : 0}>
          <Bloom
            intensity={tier === 'high' ? 0.4 : 0.2}
            luminanceThreshold={0.3}
            luminanceSmoothing={0.95}
            mipmapBlur
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={[0.0008, 0.0008]}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette eskil={false} offset={0.2} darkness={0.9} />
        </EffectComposer>
      </PerformanceMonitor>
    </Canvas>
  );
}
