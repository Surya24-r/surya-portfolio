"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import type { Mesh } from "three";
import type { SceneColors } from "@/lib/sceneState";

type Props = {
  colors: SceneColors;
  reduce: boolean;
  distanceFactor?: number;
  scale?: number;
  showCode?: boolean;
};

export default function AICore({ colors, reduce, distanceFactor = 14, scale = 1, showCode = true }: Props) {
  const wire = useRef<Mesh>(null);
  const core = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (reduce) return;
    if (wire.current) {
      wire.current.rotation.x += delta * 0.2;
      wire.current.rotation.y += delta * 0.3;
    }
    if (core.current) {
      core.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.04);
    }
  });

  return (
    <Float speed={reduce ? 0 : 1.2} rotationIntensity={0.3} floatIntensity={reduce ? 0 : 0.6}>
      <group scale={scale}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.9, 2]} />
          <meshPhysicalMaterial
            color={colors.primary}
            emissive={colors.primary}
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.4}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial color={colors.accent} wireframe transparent opacity={0.35} />
        </mesh>

        {showCode && (
          <Html center distanceFactor={distanceFactor} position={[0, -2.4, 0]} style={{ pointerEvents: "none" }}>
            <div className="glass-strong whitespace-nowrap rounded-xl px-4 py-3 font-mono text-[11px] leading-5 text-slate-200">
              <div>
                <span className="text-accent-violet">def</span> <span className="text-accent-cyan">answer</span>(q):
              </div>
              <div className="pl-3">docs = retrieve(q)</div>
              <div className="pl-3">return llm.generate(docs)</div>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}