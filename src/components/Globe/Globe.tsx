"use client";

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

export default function Globe() {
  const globeRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.05;
    }
  });
  
  return (
    <group ref={globeRef}>
      {/* Light Core */}
      <Sphere args={[0.99, 64, 64]}>
        <meshBasicMaterial
          color="#F1F5F9"
          transparent
          opacity={0.15}
        />
      </Sphere>

      {/* Primary Technical Mesh - AWS Blue */}
      <Sphere args={[1, 64, 64]}>
        <meshBasicMaterial
          color="#0073BB"
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>

      {/* Secondary Accent Mesh */}
      <Sphere args={[1.005, 32, 32]}>
        <meshBasicMaterial
          color="#94A3B8"
          wireframe
          transparent
          opacity={0.2}
        />
      </Sphere>
    </group>
  );
}
