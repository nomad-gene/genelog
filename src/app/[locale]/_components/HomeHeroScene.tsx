'use client';

import { Canvas } from '@react-three/fiber';
import type { RingColors } from '../_hooks/useHeroRing';
import { useHeroScene } from '../_hooks/useHeroScene';

type HomeHeroSceneProps = {
  colors: RingColors;
  // false pauses rendering while the hero is off screen
  visible: boolean;
  onReadyChange: (ready: boolean) => void;
};

/**
 * Gradient ring
 * Client Component
 * @returns three.js meshes driven by useHeroScene
 */
function HomeHeroRingMeshes({
  colors,
  onReadyChange,
}: Omit<HomeHeroSceneProps, 'visible'>) {
  const { groupRef, ringRef, geometry } = useHeroScene({
    colors,
    onReadyChange,
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.3} metalness={0.25} />
      </mesh>
    </group>
  );
}

/**
 * 3D hero ring canvas (loaded on demand with three.js)
 * Client Component
 * @returns Transparent canvas behind the profile photo
 */
export function HomeHeroScene({
  colors,
  visible,
  onReadyChange,
}: HomeHeroSceneProps) {
  return (
    <Canvas
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      // The link around the orb keeps its hover and click
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <HomeHeroRingMeshes colors={colors} onReadyChange={onReadyChange} />
    </Canvas>
  );
}
