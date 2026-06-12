import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { particleVertex, particleFragment } from './shaders';

interface Props {
  count: number;
  mouse: React.MutableRefObject<{ x: number; y: number; tx: number; ty: number }>;
  scroll: React.MutableRefObject<number>;
}

// GPU particle system driven by a custom GLSL curl-noise vertex shader.
export default function Particles({ count, mouse, scroll }: Props) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const points = useRef<THREE.Points>(null!);

  const { positions, scales, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);
      scales[i] = 0.3 + Math.random() * 0.9;
      seeds[i * 3] = Math.random() * 10;
      seeds[i * 3 + 1] = Math.random();
      seeds[i * 3 + 2] = Math.random() * 10;
    }
    return { positions, scales, seeds };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 18 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uMouse.value.x += (mouse.current.tx - uniforms.uMouse.value.x) * 0.04;
    uniforms.uMouse.value.y += (mouse.current.ty - uniforms.uMouse.value.y) * 0.04;
    uniforms.uScroll.value += (scroll.current - uniforms.uScroll.value) * 0.04;
    if (points.current) points.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={mat}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
