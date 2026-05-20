import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = () => {
  const ref = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(3000 * 3);
    const cols = new Float32Array(3000 * 3);
    const colorPurple = new THREE.Color('#9d4edd');
    const colorBlue = new THREE.Color('#00d4ff');
    const colorCrimson = new THREE.Color('#ff003c');

    // Seeded random for idempotency
    let seed = 123;
    const random = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < 3000; i++) {
      pos[i * 3] = (random() - 0.5) * 12;
      pos[i * 3 + 1] = (random() - 0.5) * 12;
      pos[i * 3 + 2] = (random() - 0.5) * 12;

      const rand = random();
      const mixedColor = rand > 0.6 ? colorPurple : rand > 0.3 ? colorBlue : colorCrimson;
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }
    return [pos, cols];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    ref.current.rotation.x = time * 0.02;
    ref.current.rotation.y = time * 0.03;

    // Smooth mouse movement
    const targetX = state.mouse.x * 0.5;
    const targetY = state.mouse.y * 0.5;
    ref.current.position.x += (targetX - ref.current.position.x) * 0.02;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.02;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

const FloatingHologram = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.5;
    meshRef.current.position.y = Math.sin(time) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[2, 0, -2]}>
        <torusKnotGeometry args={[0.5, 0.15, 128, 16]} />
        <meshStandardMaterial
          color="#9d4edd"
          emissive="#9d4edd"
          emissiveIntensity={2}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
};

export const Scene: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-background">
      <Canvas camera={{ position: [0, 0, 1.5], fov: 75 }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#9d4edd" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00d4ff" />
        <ParticleField />
        <FloatingHologram />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(157,78,221,0.05)_0%,transparent_70%)]"></div>
    </div>
  );
};
