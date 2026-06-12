import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshTransmissionMaterial, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
  mouse: React.MutableRefObject<{ x: number; y: number; tx: number; ty: number }>;
  scroll: React.MutableRefObject<number>;
  tier: 'low' | 'high';
}

const ARC_POINTS = 48;

function arcPoints(r: number, start: number, end: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= ARC_POINTS; i++) {
    const a = start + (end - start) * (i / ARC_POINTS);
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
  }
  return pts;
}

export default function HeroModel({ mouse, scroll, tier }: Props) {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const knot = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const energy = useRef<THREE.Mesh>(null!);

  const detail = tier === 'high' ? 1 : 0;

  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(0.9, detail), [detail]);
  const knotGeo = useMemo(() => new THREE.TorusKnotGeometry(1.35, 0.45, tier === 'high' ? 180 : 80, 24), [tier]);

  const arcs = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const phi = (i / 8) * Math.PI * 2;
      const r = 2.2 + Math.random() * 0.4;
      return arcPoints(r, phi, phi + Math.PI * 0.6);
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.2;
      group.current.rotation.x += (mouse.current.ty * 0.4 - group.current.rotation.x) * 0.05;
      group.current.position.x += (mouse.current.tx * 0.6 - group.current.position.x) * 0.04;

      const s = 1 - scroll.current * 0.45;
      group.current.scale.setScalar(THREE.MathUtils.clamp(s, 0.4, 1));
      group.current.rotation.z = scroll.current * Math.PI * 0.3;
    }
    if (core.current) {
      core.current.rotation.x = t * 0.6;
      core.current.rotation.y = t * 0.3;
    }
    if (knot.current) {
      knot.current.rotation.x = t * 0.2;
      knot.current.rotation.y = t * 0.5;
      const pulse = 1 + Math.sin(t * 2) * 0.05;
      knot.current.scale.setScalar(pulse);
    }
    if (ring.current) ring.current.rotation.z = t * 0.4;
    if (ring2.current) {
      ring2.current.rotation.x = t * 0.25;
      ring2.current.rotation.y = t * 0.35;
    }
    if (energy.current) {
      energy.current.rotation.x = t * 0.15;
      energy.current.rotation.y = t * 0.3;
      energy.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.06);
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group}>
        {/* inner core */}
        <mesh ref={core} geometry={coreGeo} castShadow>
          <MeshDistortMaterial
            color="#ff3d81"
            emissive="#7c5cff"
            emissiveIntensity={0.8}
            roughness={0.1}
            metalness={0.95}
            distort={tier === 'high' ? 0.4 : 0.25}
            speed={2}
          />
        </mesh>

        {/* torus knot — the distinctive signature shape */}
        <mesh ref={knot} castShadow>
          <primitive object={knotGeo} />
          <MeshTransmissionMaterial
            backside
            samples={tier === 'high' ? 8 : 4}
            thickness={0.4}
            roughness={0.05}
            transmission={0.9}
            ior={1.6}
            chromaticAberration={0.6}
            color="#7c5cff"
            attenuationColor="#ff3d81"
            attenuationDistance={1.5}
          />
        </mesh>

        {/* transmissive glass shell */}
        {tier === 'high' ? (
          <mesh scale={1.75}>
            <icosahedronGeometry args={[1.3, 0]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.3}
              roughness={0.15}
              transmission={0.6}
              ior={1.3}
              chromaticAberration={0.3}
              color="#2de2e6"
              attenuationColor="#7c5cff"
              attenuationDistance={3}
              opacity={0.6}
            />
          </mesh>
        ) : (
          <mesh scale={1.75}>
            <icosahedronGeometry args={[1.3, 0]} />
            <meshStandardMaterial color="#2de2e6" transparent opacity={0.1} roughness={0.1} metalness={0.6} />
          </mesh>
        )}

        {/* energy field / inner glow sphere */}
        <mesh ref={energy}>
          <sphereGeometry args={[1.8, 24, 24]} />
          <meshStandardMaterial
            color="#7c5cff"
            transparent
            opacity={0.06}
            roughness={0}
            metalness={0}
            side={THREE.BackSide}
          />
        </mesh>

        {/* signature arc meridians */}
        {tier === 'high' && arcs.map((pts, i) => (
          <Line
            key={i}
            points={pts}
            color="#2de2e6"
            lineWidth={0.5}
            opacity={0.25}
            transparent
          />
        ))}

        {/* orbiting rings */}
        <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.025, 16, tier === 'high' ? 128 : 64]} />
          <meshStandardMaterial color="#ffb347" emissive="#ffb347" emissiveIntensity={2} roughness={0.2} />
        </mesh>
        <mesh ref={ring2} rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[3.3, 0.015, 16, tier === 'high' ? 128 : 64]} />
          <meshStandardMaterial color="#2de2e6" emissive="#2de2e6" emissiveIntensity={1.5} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}
