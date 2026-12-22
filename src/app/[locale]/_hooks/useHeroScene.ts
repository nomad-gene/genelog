'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  Color,
  Float32BufferAttribute,
  type Group,
  type Mesh,
  TorusGeometry,
} from 'three';
import type { RingColors } from './useHeroRing';

// Radians per second
const RING_SPIN = 0.9;
const ORBIT_SPIN = 0.45;
// Max lean toward the pointer, in radians (~20°)
const MAX_LEAN = 0.35;
// Pointer distance (px) from the ring centre that gives the full lean
const LEAN_RANGE = 600;
// How quickly the lean catches up with the pointer (per second)
const LEAN_EASE = 4;

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** Torus whose vertex colors run accent → accent-2 → accent-3 → accent around the ring. */
function gradientTorus(colors: RingColors) {
  const geometry = new TorusGeometry(1.5, 0.075, 24, 180);
  const stops = [...colors, colors[0]].map((value) => new Color(value));
  const position = geometry.getAttribute('position');
  const values = new Float32Array(position.count * 3);
  const color = new Color();
  for (let i = 0; i < position.count; i++) {
    // 0..1 around the ring
    const t =
      (Math.atan2(position.getY(i), position.getX(i)) / (2 * Math.PI) + 1) % 1;
    const scaled = t * (stops.length - 1);
    const index = Math.min(Math.floor(scaled), stops.length - 2);
    color.lerpColors(stops[index], stops[index + 1], scaled - index);
    color.toArray(values, i * 3);
  }
  geometry.setAttribute('color', new Float32BufferAttribute(values, 3));
  return geometry;
}

type HeroSceneOptions = {
  colors: RingColors;
  // A state setter, so it is stable across renders
  onReadyChange: (ready: boolean) => void;
};

/**
 * Hero ring animation inside the canvas
 * Client Hook
 * @returns Refs for the tilting group, the spinning ring and the orbit, plus the ring geometry
 */
export function useHeroScene({ colors, onReadyChange }: HeroSceneOptions) {
  const groupRef = useRef<Group>(null);
  const ringRef = useRef<Mesh>(null);
  const orbitRef = useRef<Group>(null);
  // Pointer offset from the ring centre, -1..1 per axis
  const pointer = useRef({ x: 0, y: 0 });
  const gl = useThree((state) => state.gl);

  // colors is a fresh array each render; key the geometry on its contents
  const colorKey = colors.join(' ');
  const geometry = useMemo(
    () => gradientTorus(colorKey.split(' ') as RingColors),
    [colorKey],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  // Set after a lost context comes back; cleared by the first frame drawn with it
  const restoring = useRef(false);

  // Tells the hero to hide the CSS ring once the canvas exists, and to bring it
  // back on unmount or while the GPU context is lost (the canvas draws nothing then)
  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (event: Event) => {
      // Lets the browser restore the context later
      event.preventDefault();
      onReadyChange(false);
    };
    const onRestored = () => {
      restoring.current = true;
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    onReadyChange(true);
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      onReadyChange(false);
    };
  }, [gl, onReadyChange]);

  // The whole window steers the ring, measured from the ring's own centre
  useEffect(() => {
    const canvas = gl.domElement;
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.current = {
        x: clamp((event.clientX - (rect.left + rect.width / 2)) / LEAN_RANGE),
        y: clamp((event.clientY - (rect.top + rect.height / 2)) / LEAN_RANGE),
      };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [gl]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    const ring = ringRef.current;
    const orbit = orbitRef.current;
    if (!group || !ring || !orbit) return;
    if (restoring.current) {
      restoring.current = false;
      onReadyChange(true);
    }
    // Spinning the gradient reads like the CSS conic ring, but with depth
    ring.rotation.z -= delta * RING_SPIN;
    orbit.rotation.y += delta * ORBIT_SPIN;
    const ease = 1 - Math.exp(-LEAN_EASE * delta);
    group.rotation.y +=
      (pointer.current.x * MAX_LEAN - group.rotation.y) * ease;
    group.rotation.x +=
      (pointer.current.y * MAX_LEAN - group.rotation.x) * ease;
  });

  return { groupRef, ringRef, orbitRef, geometry, satellite: colors[2] };
}
