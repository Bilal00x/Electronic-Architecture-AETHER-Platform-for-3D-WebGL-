import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Item {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Vector3;
  scale: number;
  shape: number;
  color: string;
}

// Floating 3D primitives with physics-like drift, bounce and spin.
export default function FloatingObjects({ count, scroll }: { count: number; scroll: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null!);
  const refs = useRef<THREE.Mesh[]>([]);

  const items = useMemo<Item[]>(() => {
    const palette = ['#ff3d81', '#7c5cff', '#2de2e6', '#ffb347'];
    return Array.from({ length: count }, () => ({
      pos: new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8 - 2),
      vel: new THREE.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4),
      rot: new THREE.Vector3(Math.random(), Math.random(), Math.random()),
      scale: 0.15 + Math.random() * 0.45,
      shape: Math.floor(Math.random() * 4),
      color: palette[Math.floor(Math.random() * palette.length)],
    }));
  }, [count]);

  const bound = new THREE.Vector3(9, 6, 5);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    items.forEach((it, i) => {
      const m = refs.current[i];
      if (!m) return;
      // integrate velocity
      it.pos.addScaledVector(it.vel, d);
      // soft bounce off invisible bounds
      (['x', 'y', 'z'] as const).forEach((ax) => {
        if (Math.abs(it.pos[ax]) > bound[ax]) {
          it.vel[ax] *= -1;
          it.pos[ax] = THREE.MathUtils.clamp(it.pos[ax], -bound[ax], bound[ax]);
        }
      });
      m.position.copy(it.pos);
      m.rotation.x += it.rot.x * d;
      m.rotation.y += it.rot.y * d;
    });
    if (group.current) {
      group.current.position.y = scroll.current * 4;
      group.current.rotation.y += d * 0.05;
    }
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) refs.current[i] = el; }}
          position={it.pos}
          scale={it.scale}
        >
          {it.shape === 0 && <boxGeometry args={[1, 1, 1]} />}
          {it.shape === 1 && <octahedronGeometry args={[1, 0]} />}
          {it.shape === 2 && <tetrahedronGeometry args={[1, 0]} />}
          {it.shape === 3 && <dodecahedronGeometry args={[1, 0]} />}
          <meshStandardMaterial
            color={it.color}
            emissive={it.color}
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}
