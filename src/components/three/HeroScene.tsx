"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

function GlassPanel({
  position,
  rotation,
  size = [2.1, 1.35, 0.06],
  accent = false,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  size?: [number, number, number];
  accent?: boolean;
}) {
  const [w, h, d] = size;
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[w, h, d]} />
        <meshPhysicalMaterial
          color={accent ? "#3978DB" : "#E2ECFA"}
          transparent
          opacity={accent ? 0.22 : 0.14}
          roughness={0.18}
          metalness={0.25}
          clearcoat={0.8}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(w, h, d)]} />
        <lineBasicMaterial
          color={accent ? "#60A5FA" : "#93C5FD"}
          transparent
          opacity={0.48}
        />
      </lineSegments>
    </group>
  );
}

function DigitalArchitectureRig() {
  const rigRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (rigRef.current) {
      const targetX = state.pointer.y * 0.16;
      const targetY = state.pointer.x * 0.24;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetX,
        0.05
      );
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetY,
        0.05
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.09;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.14;
    }
  });

  const nodes: [number, number, number][] = [
    [-2.4, 1.25, -0.6],
    [0, 0, 0],
    [2.3, -0.95, 0.3],
    [-1.85, -1.35, 0.5],
    [1.8, 1.4, -0.45],
  ];

  return (
    <group ref={rigRef} position={[0.45, 0, 0]}>
      {/* Central Architectural Geometric Core */}
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
        <group>
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[1.08, 1]} />
            <meshStandardMaterial
              color="#1A3365"
              metalness={0.55}
              roughness={0.25}
              wireframe
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.62, 0]} />
            <meshPhysicalMaterial
              color="#3978DB"
              metalness={0.35}
              roughness={0.18}
              transparent
              opacity={0.72}
              clearcoat={1}
            />
          </mesh>
        </group>
      </Float>

      {/* Precision Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.15, 0.015, 16, 120]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.1, -0.35, 0]}>
        <torusGeometry args={[2.75, 0.01, 16, 120]} />
        <meshBasicMaterial color="#93C5FD" transparent opacity={0.22} />
      </mesh>

      {/* Floating Glass Architecture Panels */}
      <Float speed={1.7} rotationIntensity={0.18} floatIntensity={0.5}>
        <GlassPanel
          position={[-2.1, 1.15, -0.45]}
          rotation={[0.14, 0.32, -0.06]}
          size={[1.85, 1.15, 0.05]}
          accent
        />
      </Float>

      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.45}>
        <GlassPanel
          position={[2.05, -0.88, 0.38]}
          rotation={[-0.12, -0.35, 0.08]}
          size={[1.95, 1.2, 0.05]}
        />
      </Float>

      <Float speed={1.9} rotationIntensity={0.2} floatIntensity={0.4}>
        <GlassPanel
          position={[1.72, 1.45, -0.55]}
          rotation={[0.2, -0.25, 0.04]}
          size={[1.35, 0.85, 0.04]}
        />
      </Float>

      {/* Subtle Connected Architectural Nodes */}
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.14, 0.14, 0.14]} />
          <meshStandardMaterial
            color={idx === 1 ? "#FFFFFF" : "#60A5FA"}
            emissive="#3978DB"
            emissiveIntensity={0.55}
          />
        </mesh>
      ))}

      <Line
        points={[nodes[0], nodes[1], nodes[2]]}
        color="#5B9BFF"
        lineWidth={1}
        transparent
        opacity={0.32}
      />
      <Line
        points={[nodes[3], nodes[1], nodes[4]]}
        color="#93C5FD"
        lineWidth={1}
        transparent
        opacity={0.25}
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#FFFFFF" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#3978DB" />
      <pointLight position={[3, 3, -2]} intensity={1.1} color="#93C5FD" />
      <DigitalArchitectureRig />
    </Canvas>
  );
}
