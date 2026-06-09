"use client";

import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import Globe from './Globe';
import RegionMarkers from './RegionMarkers';
import { AWSService } from '@/data/services';

interface GlobeSceneProps {
  services: AWSService[];
  onSelectService: (service: AWSService) => void;
  selectedService: AWSService | null;
}

export default function GlobeScene({ services, onSelectService, selectedService }: GlobeSceneProps) {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const controlsRef = useRef<any>(null);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 10], fov: 45 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6.5]} fov={40} />
        <OrbitControls 
          ref={controlsRef}
          enablePan={false} 
          enableZoom={false} 
          minDistance={6.5} 
          maxDistance={6.5}
          autoRotate={false} 
        />
        
        <ambientLight intensity={1.2} />
        <spotLight position={[10, 15, 10]} angle={0.25} penumbra={1} intensity={2} castShadow />
        <directionalLight position={[-5, 5, 5]} intensity={1.5} color="#00A3FF" />
        <pointLight position={[0, -10, 0]} intensity={1} color="#0073BB" />
        
        <Suspense fallback={null}>
          <RotatingGroup 
            services={services} 
            onSelectService={onSelectService} 
            selectedService={selectedService} 
            setHoveredService={setHoveredService} 
          />
        </Suspense>

        <ContactShadows 
          position={[0, -4.5, 0]} 
          opacity={0.1} 
          scale={30} 
          blur={3} 
          far={10} 
        />
      </Canvas>
    </div>
  );
}

function RotatingGroup({ services, onSelectService, selectedService, setHoveredService }: any) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      if (selectedService) {
        // Calculate target rotation to bring selected service to front
        const phi = (90 - selectedService.lat) * (Math.PI / 180);
        const theta = (selectedService.lng + 180) * (Math.PI / 180);
        
        const targetX = phi - Math.PI / 2;
        const targetY = -theta + Math.PI / 2;

        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
      } else {
        // NO AUTO-ROTATION: Allowing OrbitControls to have full authority
      }
    }
  });

  return (
    <group ref={groupRef} scale={1.5}>
      <Globe />
      {/* Reusing RegionMarkers for services as the coordinate mapping is identical */}
      <RegionMarkers 
        regions={services} 
        onSelect={onSelectService}
        onHover={setHoveredService}
      />
    </group>
  );
}
