import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { nebulaVertex, nebulaFragment } from './shaders';

// Fullscreen quad rendering a custom fbm nebula shader behind everything.
export default function NebulaBackground({ scroll }: { scroll: React.MutableRefObject<number> }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uScroll: { value: 0 },
    }),
    [] // eslint-disable-line
  );

  useFrame((_, delta) => {
    if (!mat.current) return;
    uniforms.uTime.value += delta;
    uniforms.uResolution.value.set(size.width, size.height);
    uniforms.uScroll.value += (scroll.current - uniforms.uScroll.value) * 0.05;
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10} position={[0, 0, -1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
