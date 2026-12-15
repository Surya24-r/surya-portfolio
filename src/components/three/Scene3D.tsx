"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import type { SceneColors } from "@/lib/sceneState";
import { ecosystemRings } from "@/lib/techStack";
import AICore from "./AICore";
import TechOrbit from "./TechOrbit";

export default function Scene3D({ colors }: { colors: SceneColors }) {
  const reduce = !!useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Render only while the hero card is actually on screen. No margin: an off-screen
  // canvas costs GPU time for nothing, and the card is visible well before it is needed.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 24], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 6]} intensity={1.2} color={colors.accent} />
        <pointLight position={[-4, -3, 4]} intensity={1} color={colors.secondary} />

        <AICore colors={colors} reduce={reduce} distanceFactor={24} showCode={false} />
        <TechOrbit
          rings={ecosystemRings}
          color={colors.accent}
          reduce={reduce}
          badgeSize={34}
          distanceFactor={24}
          localPointer
        />
      </Canvas>
    </div>
  );
}