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

// The orbit lies in the XZ plane, tipped toward the camera so it reads as an ellipse
const ORBIT_TILT: [number, number, number] = [-0.5, 0, 0.45];
const ORBIT_RADIUS = 1.58;

/**
 * Gradient ring, orbit and satellite
 * Client Component
 * @returns three.js meshes driven by useHeroScene
 */
function HomeHeroRingMeshes({
  colors,
  onReadyChange,
}: Omit<HomeHeroSceneProps, 'visible'>) {
  const { groupRef, ringRef, orbitRef, geometry, satellite } = useHeroScene({
    colors,
    onReadyChange,
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.3} metalness={0.25} />
      </mesh>
      <group rotation={ORBIT_TILT}>
        <group ref={orbitRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[ORBIT_RADIUS, 0.01, 8, 160]} />
            <meshBasicMaterial color={satellite} transparent opacity={0.5} />
          </mesh>
          <mesh position={[ORBIT_RADIUS, 0, 0]}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshStandardMaterial color={satellite} roughness={0.4} />
          </mesh>
        </group>
      </group>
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
