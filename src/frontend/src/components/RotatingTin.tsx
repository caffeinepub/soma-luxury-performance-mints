import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

export function RotatingTin() {
  const meshRef = useRef<THREE.Mesh>(null);

  // Rotate slowly on Y axis
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {/* Tin shape - rounded box approximation */}
      <boxGeometry args={[2, 0.6, 1.2]} />
      <meshStandardMaterial
        color="#1a1a1a"
        metalness={0.9}
        roughness={0.2}
        envMapIntensity={1}
      />

      {/* Emerald accent stripe */}
      <mesh position={[0, 0, 0.61]}>
        <boxGeometry args={[2.01, 0.1, 0.02]} />
        <meshStandardMaterial color="#2d5f4f" metalness={0.8} roughness={0.3} />
      </mesh>
    </mesh>
  );
}
