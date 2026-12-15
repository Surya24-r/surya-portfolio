"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { segmentsGeometry, type V3 } from "@/lib/geometry3d";
import type { RingConfig } from "@/lib/techStack";

// Background version of the tech orbits: colored 3D nodes with no DOM labels.
// Labels are expensive to position every frame, so they are only shown in the hero card.

function Band({
  ring,
  accent,
  reduce,
  mobile,
}: {
  ring: RingConfig;
  accent: string;
  reduce: boolean;
  mobile: boolean;
}) {
  const spin = useRef<Group>(null);
  const items = mobile ? ring.items.slice(0, 4) : ring.items;
  const n = items.length;

  const positions = useMemo<V3[]>(
    () =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return [Math.cos(a) * ring.radius, 0, Math.sin(a) * ring.radius];
      }),
    [n, ring.radius],
  );

  const rim = useMemo(
    () => segmentsGeometry(positions.map((p, i): [V3, V3] => [p, positions[(i + 1) % n]])),
    [positions, n],
  );

  useFrame((_, delta) => {
    if (!reduce && spin.current) spin.current.rotation.y += delta * ring.speed;
  });

  return (
    <group rotation={[ring.tilt, 0, 0]}>
      <group ref={spin}>
        <lineSegments geometry={rim}>
          <lineBasicMaterial color={accent} transparent opacity={0.45} />
        </lineSegments>
        {items.map((t, i) => (
          <mesh key={t.id} position={positions[i]}>
            <sphereGeometry args={[0.3, 14, 14]} />
            <meshStandardMaterial color={t.color} emissive={t.color} emissiveIntensity={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function LiteOrbit({
  rings,
  accent,
  reduce,
  mobile = false,
}: {
  rings: RingConfig[];
  accent: string;
  reduce: boolean;
  mobile?: boolean;
}) {
  return (
    <group>
      {rings.map((ring) => (
        <Band key={ring.id} ring={ring} accent={accent} reduce={reduce} mobile={mobile} />
      ))}
    </group>
  );
}