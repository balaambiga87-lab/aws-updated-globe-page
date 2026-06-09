"use client";

import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface MarkerData {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface RegionMarkersProps {
  regions: MarkerData[];
  onSelect: (item: any) => void;
  onHover: (id: string | null) => void;
}

export default function RegionMarkers({ regions, onSelect, onHover }: RegionMarkersProps) {
  const radius = 1.05; 

  const getPosition = (lat: number, lng: number): [number, number, number] => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return [x, y, z];
  };

  return (
    <group>
      {regions.map((item) => {
        const position = getPosition(item.lat, item.lng);
        return (
          <Marker 
            key={item.id} 
            item={item} 
            position={position} 
            onSelect={onSelect}
            onHover={onHover}
          />
        );
      })}
    </group>
  );
}

function Marker({ 
  item, 
  position, 
  onSelect,
  onHover 
}: { 
  item: any; 
  position: [number, number, number]; 
  onSelect: (item: any) => void;
  onHover: (id: string | null) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      {/* PRECISION HIT AREA - Standardized for effortless but precise selection */}
      <mesh 
        onClick={(e) => {
          e.stopPropagation();
          onSelect(item);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(item.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* VISUAL CORE - Reverted to original professional size */}
      <mesh raycast={() => null}>
        <sphereGeometry args={[0.03, 24, 24]} />
        <meshStandardMaterial 
          color="#003366" 
          emissive="#0073BB" 
          emissiveIntensity={hovered ? 30 : 10} 
          metalness={1}
          roughness={0}
        />
      </mesh>

      {/* Pulse Effect */}
      <mesh scale={hovered ? 3.0 : 2.2} raycast={() => null}>
        <sphereGeometry args={[0.035, 24, 24]} />
        <meshBasicMaterial 
          color="#0073BB" 
          transparent 
          opacity={hovered ? 0.6 : 0.2} 
        />
      </mesh>

      {hovered && (
        <Html 
          distanceFactor={10} 
          position={[0, 0.4, 0]} 
          pointerEvents="none"
          center
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.1 }}
            className="px-5 py-2.5 bg-[#0073BB] text-white rounded-2xl shadow-[0_15px_40px_rgba(0,115,187,0.2)] pointer-events-none flex items-center gap-3 border-2 border-white whitespace-nowrap z-50 transform"
            style={{ pointerEvents: 'none' }}
          >
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[13px] font-black uppercase tracking-widest">{item.name}</span>
          </motion.div>
        </Html>
      )}
    </group>
  );
}
