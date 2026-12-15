"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { Group, Mesh } from "three";
import TechBadge from "./TechBadge";
import { segmentsGeometry, type V3 } from "@/lib/geometry3d";
import type { RingConfig } from "@/lib/techStack";
import { sceneState } from "@/lib/sceneState";

type Props = {
  rings: RingConfig[];
  color: string;
  reduce: boolean;
  mobile?: boolean;
  badgeSize?: number;
  distanceFactor?: number;
  localPointer?: boolean; // true inside the hero card canvas
};

// Glowing dots that travel along the spokes from each logo to the center.
function Pulses({ targets, color, reduce }: { targets: V3[]; color: string; reduce: boolean }) {
  const refs = useRef<(Mesh | null)[]>([]);

  useFrame((state) => {
    if (reduce) return;
    const t = state.clock.elapsedTime;
    targets.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      const f = (t * 0.35 + i / targets.length) % 1; // 0 at logo, 1 at center
      m.position.set(p[0] * (1 - f), p[1] * (1 - f), p[2] * (1 - f));
      m.scale.setScalar(Math.sin(f * Math.PI));
    });
  });

  return (
    <>
      {targets.map((_, i) => (
        <mesh
          key={i}
          visible={!reduce}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshBasicMaterial color={color} transparent opacity={0.9} />
        </mesh>
      ))}
    </>
  );
}

function RingBand({
  ring,
  color,
  reduce,
  mobile,
  badgeSize,
  distanceFactor,
}: {
  ring: RingConfig;
  color: string;
  reduce: boolean;
  mobile: boolean;
  badgeSize: number;
  distanceFactor: number;
}) {
  const spin = useRef<Group>(null);
  const items = mobile ? ring.items.slice(0, 5) : ring.items;
  const n = items.length;

  const positions = useMemo<V3[]>(
    () =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return [Math.cos(a) * ring.radius, 0, Math.sin(a) * ring.radius];
      }),
    [n, ring.radius],
  );

  const spokes = useMemo(
    () => segmentsGeometry(positions.map((p): [V3, V3] => [[0, 0, 0], p])),
    [positions],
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
        <lineSegments geometry={spokes}>
          <lineBasicMaterial color={color} transparent opacity={0.18} />
        </lineSegments>
        <lineSegments geometry={rim}>
          <lineBasicMaterial color={color} transparent opacity={0.55} />
        </lineSegments>

        <Pulses targets={positions} color={color} reduce={reduce} />

        {items.map((tech, i) => (
          <group key={tech.id} position={positions[i]}>
            {/* `center` lets drei apply the centering transform itself. Adding our own
                -translate wrapper on top of it would shift every label twice. */}
            <Html center distanceFactor={distanceFactor} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
              <TechBadge tech={tech} size={badgeSize} />
            </Html>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function TechOrbit({
  rings,
  color,
  reduce,
  mobile = false,
  badgeSize = 44,
  distanceFactor = 14,
  localPointer = false,
}: Props) {
  const root = useRef<Group>(null);
  const { pointer } = useThree();

  // Mouse response: the whole ecosystem leans toward the cursor.
  useFrame(() => {
    if (!root.current || reduce) return;
    const px = localPointer ? pointer.x : sceneState.pointerX;
    const py = localPointer ? pointer.y : sceneState.pointerY;
    root.current.rotation.x += (py * 0.2 - root.current.rotation.x) * 0.05;
    root.current.rotation.y += (px * 0.3 - root.current.rotation.y) * 0.05;
  });

  return (
    <group ref={root}>
      {rings.map((ring) => (
        <RingBand
          key={ring.id}
          ring={ring}
          color={color}
          reduce={reduce}
          mobile={mobile}
          badgeSize={badgeSize}
          distanceFactor={distanceFactor}
        />
      ))}
    </group>
  );
}