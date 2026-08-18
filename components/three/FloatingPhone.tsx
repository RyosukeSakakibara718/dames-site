"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function PhoneMesh() {
  return (
    <Float speed={1.3} rotationIntensity={0.55} floatIntensity={1.1}>
      <group rotation={[0.12, 0.55, 0]}>
        <mesh>
          <boxGeometry args={[1.6, 3.2, 0.18]} />
          <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[1.4, 2.9]} />
          <meshStandardMaterial color="#e07a5f" emissive="#e07a5f" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, 1.32, 0.11]}>
          <boxGeometry args={[0.3, 0.06, 0.02]} />
          <meshStandardMaterial color="#0b0c10" />
        </mesh>
      </group>
    </Float>
  );
}

export default function FloatingPhone() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 6], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <PhoneMesh />
    </Canvas>
  );
}
