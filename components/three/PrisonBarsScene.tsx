"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BAR_COUNT = 9;
const PARTICLE_COUNT = 140;

function Bars() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.15) * 0.08;
  });

  const bars = useMemo(
    () =>
      Array.from({ length: BAR_COUNT }, (_, i) => {
        const x = (i - (BAR_COUNT - 1) / 2) * 1.1;
        return { x, key: i };
      }),
    []
  );

  return (
    <group ref={group}>
      {bars.map(({ x, key }) => (
        <mesh key={key} position={[x, 0, 0]}>
          <boxGeometry args={[0.09, 9, 0.18]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 3.3, 0]}>
        <boxGeometry args={[BAR_COUNT * 1.15, 0.18, 0.24]} />
        <meshStandardMaterial color="#0b0c10" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -3.3, 0]}>
        <boxGeometry args={[BAR_COUNT * 1.15, 0.18, 0.24]} />
        <meshStandardMaterial color="#0b0c10" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

function ChainParticles() {
  const points = useRef<THREE.Points>(null);

  // This component is only ever loaded client-side (dynamic import with
  // ssr: false in Hero.tsx), so Math.random() here never runs during SSR.
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const spd = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3] = (Math.random() - 0.5) * 14;
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3 + 1] = Math.random() * 12 - 6;
      // eslint-disable-next-line react-hooks/purity
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      // eslint-disable-next-line react-hooks/purity
      spd[i] = 0.15 + Math.random() * 0.35;
    }
    return [pos, spd];
  }, []);

  useFrame(() => {
    if (!points.current) return;
    const array = points.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      array[i * 3 + 1] -= speeds[i] * 0.02;
      if (array[i * 3 + 1] < -6.5) {
        array[i * 3 + 1] = 6.5;
      }
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e07a5f" size={0.045} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

export default function PrisonBarsScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} />
      <Bars />
      <ChainParticles />
    </Canvas>
  );
}
