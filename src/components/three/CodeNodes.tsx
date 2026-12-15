"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import { segmentsGeometry, type V3 } from "@/lib/geometry3d";
import { sceneState, type SceneColors } from "@/lib/sceneState";

const COUNT = 16;

function layout(): V3[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const t = i / COUNT;
    const a = t * Math.PI * 6;
    const r = 1.2 + (i % 4) * 0.7;
    return [Math.cos(a) * r, (t - 0.5) * 5, Math.sin(a) * r * 0.6];
  });
}

export default function CodeNodes({ colors, reduce }: { colors: SceneColors; reduce: boolean }) {
  const group = useRef<Group>(null);
  const meshes = useRef<(Mesh | null)[]>([]);
  const pts = useMemo(layout, []);

  const edges = useMemo(() => {
    const pairs: [V3, V3][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]);
        if (d < 2.4) pairs.push([pts[i], pts[j]]);
      }
    }
    return segmentsGeometry(pairs);
  }, [pts]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current && !reduce) group.current.rotation.y += delta * 0.08;
    // Nodes brighten and swell while a project card is hovered.
    const boost = sceneState.hovered >= 0 ? 0.25 : 0;
    meshes.current.forEach((m, i) => {
      if (!m) return;
      const s = 1 + (reduce ? 0 : Math.sin(t * 1.5 + i) * 0.08) + boost;
      m.scale.setScalar(s);
      (m.material as MeshStandardMaterial).emissiveIntensity = 0.3 + boost * 2;
    });
  });

  return (
    <group ref={group}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={colors.accent} transparent opacity={0.3} />
      </lineSegments>
      {pts.map((p, i) => (
        <mesh
          key={i}
          position={p}
          ref={(el) => {
            meshes.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.1, 14, 14]} />
          <meshStandardMaterial color={i % 2 ? colors.secondary : colors.primary} emissive={colors.accent} emissiveIntensity={0.3} />
        </mesh>
      ))}
    </group>
  );
}