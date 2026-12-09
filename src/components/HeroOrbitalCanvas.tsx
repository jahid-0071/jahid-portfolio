"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OrbitalSceneProps {
  isDark: boolean;
}

function OrbitalAstrolabe({ isDark }: OrbitalSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + ((i % 5) * 0.14);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.24;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.08,
        0.04,
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.18;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * 0.14;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.12;
      coreRef.current.rotation.z += delta * 0.06;
    }
  });

  const primaryColor = isDark ? "#38BDF8" : "#0284C7";
  const secondaryColor = isDark ? "#818CF8" : "#4F46E5";
  const particleColor = isDark ? "#BAE6FD" : "#0369A1";

  return (
    <group ref={groupRef}>
      {/* Wireframe computational icosahedral core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshBasicMaterial
          color={primaryColor}
          wireframe
          transparent
          opacity={isDark ? 0.34 : 0.28}
        />
      </mesh>

      {/* Primary tilted orbital ring */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3.2, 0.25, 0]}>
        <torusGeometry args={[1.68, 0.012, 16, 100]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={isDark ? 0.55 : 0.45}
        />
      </mesh>

      {/* Secondary perpendicular orbital ring */}
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, Math.PI / 3, 0.4]}>
        <torusGeometry args={[1.95, 0.01, 16, 100]} />
        <meshBasicMaterial
          color={secondaryColor}
          transparent
          opacity={isDark ? 0.42 : 0.35}
        />
      </mesh>

      {/* Fibonacci lattice points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={particleColor}
          size={0.036}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.65 : 0.55}
        />
      </points>
    </group>
  );
}

export function HeroOrbitalCanvas({ isDark }: OrbitalSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <OrbitalAstrolabe isDark={isDark} />
    </Canvas>
  );
}
