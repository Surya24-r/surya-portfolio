"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { SECTION_SPACING, type SceneColors } from "@/lib/sceneState";
import {
  ecosystemRings,
  languageRings,
  frameworkRings,
  toolRings,
  aiRings,
} from "@/lib/techStack";
import AICore from "./AICore";
import TechOrbit from "./TechOrbit";
import NeuralNet from "./NeuralNet";
import CodeNodes from "./CodeNodes";
import CodeSymbols from "./CodeSymbols";
import RagPipeline from "./RagPipeline";

// Each exhibit lives at its section's height. It is hidden when the camera is far away,
// which keeps the number of rendered logos low.
function Exhibit({
  index,
  x = 0,
  z = 0,
  k,
  children,
}: {
  index: number;
  x?: number;
  z?: number;
  k: number;
  children: ReactNode;
}) {
  const ref = useRef<Group>(null);
  const y = -index * SECTION_SPACING;

  useFrame((state) => {
    if (ref.current) {
      ref.current.visible = Math.abs(state.camera.position.y - y) < SECTION_SPACING * 1.6;
    }
  });

  return (
    <group ref={ref} position={[x * k, y, z]}>
      {children}
    </group>
  );
}

export default function Exhibits({
  colors,
  mobile,
  reduce,
}: {
  colors: SceneColors;
  mobile: boolean;
  reduce: boolean;
}) {
  const k = mobile ? 0.55 : 1;
  const orbit = { color: colors.accent, reduce, mobile, distanceFactor: 14 };

  return (
    <>
      {/* 0: Hero — the AI developer core with the full ecosystem around it */}
      <Exhibit index={0} x={3.8} z={-6} k={k}>
        <AICore colors={colors} reduce={reduce} />
        <TechOrbit rings={ecosystemRings} badgeSize={40} {...orbit} />
      </Exhibit>

      {/* 1: Marquee — floating code symbols */}
      <Exhibit index={1} x={-3} k={k}>
        <CodeSymbols count={6} />
      </Exhibit>

      {/* 2: About — languages */}
      <Exhibit index={2} x={-4} k={k}>
        <TechOrbit rings={languageRings} badgeSize={40} {...orbit} />
      </Exhibit>

      {/* 3: Skills — frameworks and tools */}
      <Exhibit index={3} x={4} k={k}>
        <TechOrbit rings={frameworkRings} badgeSize={40} {...orbit} />
      </Exhibit>
      <Exhibit index={3} x={4} k={k}>
        <TechOrbit rings={toolRings} badgeSize={36} {...orbit} />
      </Exhibit>

      {/* 4: Experience — neural network visualization */}
      <Exhibit index={4} x={-3.5} k={k}>
        <NeuralNet colors={colors} reduce={reduce} />
      </Exhibit>

      {/* 5: Projects — interconnected code nodes and floating symbols */}
      <Exhibit index={5} x={3.8} k={k}>
        <CodeNodes colors={colors} reduce={reduce} />
      </Exhibit>
      <Exhibit index={5} x={-3.8} k={k}>
        <CodeSymbols count={5} />
      </Exhibit>

      {/* 6: Education — AI and ML concepts */}
      <Exhibit index={6} x={4} k={k}>
        <TechOrbit rings={aiRings} badgeSize={38} {...orbit} />
      </Exhibit>

      {/* 7: Achievements — RAG pipeline from the resume */}
      <Exhibit index={7} x={0} k={k}>
        <RagPipeline colors={colors} reduce={reduce} />
      </Exhibit>

      {/* 8: Resume — core with the code snippet */}
      <Exhibit index={8} x={4} k={k}>
        <AICore colors={colors} reduce={reduce} scale={0.8} />
      </Exhibit>

      {/* 9: Contact — tools with code symbols */}
      <Exhibit index={9} x={-4} k={k}>
        <TechOrbit rings={toolRings} badgeSize={38} {...orbit} />
      </Exhibit>
      <Exhibit index={9} x={4} k={k}>
        <CodeSymbols count={3} />
      </Exhibit>
    </>
  );
}