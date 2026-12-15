"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { FileText, Scissors, Binary, Database, Bot, type LucideIcon } from "lucide-react";
import type { Mesh } from "three";
import { segmentsGeometry, type V3 } from "@/lib/geometry3d";
import type { SceneColors } from "@/lib/sceneState";

// The four-stage RAG flow from the resume, with the LLM at the end.
const STEPS: { label: string; Icon: LucideIcon }[] = [
  { label: "Documents", Icon: FileText },
  { label: "Chunks", Icon: Scissors },
  { label: "Embeddings", Icon: Binary },
  { label: "Vector DB", Icon: Database },
  { label: "LLM", Icon: Bot },
];

const X = (i: number) => (i - 2) * 2.3;
const PULSES = 3;

export default function RagPipeline({ colors, reduce }: { colors: SceneColors; reduce: boolean }) {
  const refs = useRef<(Mesh | null)[]>([]);

  const line = segmentsGeometry(
    STEPS.slice(0, -1).map((_, i): [V3, V3] => [
      [X(i), 0, 0],
      [X(i + 1), 0, 0],
    ]),
  );

  useFrame((state) => {
    if (reduce) return;
    const t = state.clock.elapsedTime;
    for (let k = 0; k < PULSES; k++) {
      const m = refs.current[k];
      if (!m) continue;
      const f = (t * 0.3 + k / PULSES) % 1;
      m.position.x = X(0) + (X(STEPS.length - 1) - X(0)) * f;
      m.scale.setScalar(Math.sin(f * Math.PI));
    }
  });

  return (
    <group>
      <lineSegments geometry={line}>
        <lineBasicMaterial color={colors.accent} transparent opacity={0.6} />
      </lineSegments>

      {Array.from({ length: PULSES }).map((_, k) => (
        <mesh
          key={k}
          position={[X(0), 0, 0]}
          ref={(el) => {
            refs.current[k] = el;
          }}
        >
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color={colors.accent} />
        </mesh>
      ))}

      {STEPS.map(({ label, Icon }, i) => (
        <group key={label} position={[X(i), 0, 0]}>
          <Html center distanceFactor={14} style={{ pointerEvents: "none" }}>
            <div className="flex flex-col items-center gap-1">
              <div className="glass-strong flex h-11 w-11 items-center justify-center rounded-xl">
                <Icon size={18} className="text-accent-violet" />
              </div>
              <span className="whitespace-nowrap text-[10px] text-slate-300">{label}</span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}