import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, PerspectiveCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const ScalesModel = () => {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, t * 0.2, 0.1);
    group.current.position.y = Math.sin(t) * 0.1;
  });

  return (
    <group ref={group}>
      {/* Central Pillar */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 4, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.8, 1, 0.4, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Beam */}
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 4, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Left Scale */}
      <group position={[-1.8, 1.5, 0]}>
        <mesh position={[0, -2, 0]}>
          <cylinderGeometry args={[0.6, 0, 0.4, 32, 1, true]} rotation={[Math.PI, 0, 0]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 2, 32]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Right Scale */}
      <group position={[1.8, 1.5, 0]}>
        <mesh position={[0, -2, 0]}>
          <cylinderGeometry args={[0.6, 0, 0.4, 32, 1, true]} rotation={[Math.PI, 0, 0]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 2, 32]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Decorative Particles */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere args={[0.05, 16, 16]} position={[2, 2, 2]}>
          <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2} />
        </Sphere>
      </Float>
    </group>
  );
};

const JusticeScales = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Suspense fallback={<div className="flex items-center justify-center w-full h-full text-gold">Loading 3D Justice...</div>}>
        <Canvas shadows gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#D4AF37" />
          
          <ScalesModel />
          
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default JusticeScales;
