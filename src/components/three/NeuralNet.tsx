"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import { segmentsGeometry, type V3 } from "@/lib/geometry3d";
import type { SceneColors } from "@/lib/sceneState";

const LAYERS = [3, 5, 5, 4, 2];

export default function NeuralNet({ colors, reduce }: { colors: SceneColors; reduce: boolean }) {
  const group = useRef<Group>(null);
  const nodeRefs = useRef<(Mesh | null)[][]>([]);

  const { nodes, edges } = useMemo(() => {
    const layers: { p: V3 }[][] = LAYERS.map((count, l) => {
      const x = (l - (LAYERS.length - 1) / 2) * 1.6;
      return Array.from({ length: count }, (_, i) => ({
        p: [x, (i - (count - 1) / 2) * 0.9, 0] as V3,
      }));
    });
    const pairs: [V3, V3][] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      for (const a of layers[l]) for (const b of layers[l + 1]) pairs.push([a.p, b.p]);
    }
    return { nodes: layers, edges: segmentsGeometry(pairs) };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current && !reduce) group.current.rotation.y = Math.sin(t * 0.25) * 0.5;
    // Signal pulses travel layer by layer.
    nodeRefs.current.forEach((layer, l) =>
      layer?.forEach((m) => {
        if (!m) return;
        const glow = reduce ? 0.3 : 0.3 + 0.7 * Math.max(0, Math.sin(t * 2 - l * 1.1));
        (m.material as MeshStandardMaterial).emissiveIntensity = glow;
      }),
    );
  });

  return (
    <group ref={group}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={colors.accent} transparent opacity={0.35} />
      </lineSegments>
      {nodes.map((layer, l) => (
        <group key={l}>
          {layer.map((n, i) => (
            <mesh
              key={i}
              position={n.p}
              ref={(el) => {
                (nodeRefs.current[l] ??= [])[i] = el;
              }}
            >
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial
                color={l % 2 ? colors.secondary : colors.primary}
                emissive={colors.accent}
                emissiveIntensity={0.4}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}