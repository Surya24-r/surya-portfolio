"use client";

import { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "../theme/ThemeProvider";
import { getPalette } from "@/lib/themes";
import { sceneState, SECTION_COUNT, SECTION_SPACING, type SceneColors } from "@/lib/sceneState";
import Exhibits from "./Exhibits";

// Moves the camera through the world as the page scrolls, with an intro fly-in and mouse parallax.
function Rig({ mobile }: { mobile: boolean }) {
  useFrame((state, delta) => {
    const s = sceneState;
    s.intro = Math.min(1, s.intro + delta / 2.6);
    const ease = 1 - Math.pow(1 - s.intro, 3);

    const cam = state.camera;
    const k = 1 - Math.pow(0.02, delta);
    const targetY = -s.progress * (SECTION_COUNT - 1) * SECTION_SPACING;
    const targetX = s.pointerX * 0.8;

    cam.position.y += (targetY - cam.position.y) * k;
    cam.position.x += (targetX - cam.position.x) * k;
    cam.position.z = (mobile ? 18 : 14) + (1 - ease) * 22;
    cam.lookAt(cam.position.x * 0.2, cam.position.y, 0);
  });
  return null;
}

function Scene({ colors, mobile, reduce }: { colors: SceneColors; mobile: boolean; reduce: boolean }) {
  return (
    <>
      <Rig mobile={mobile} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 10, 8]} intensity={1.2} color={colors.accent} />
      <pointLight position={[-6, -4, 6]} intensity={1.2} color={colors.secondary} />

      <Stars radius={70} depth={60} count={mobile ? 300 : 900} factor={3} saturation={0} fade speed={0.4} />
      <group position={[0, -40, 0]}>
        <Sparkles count={mobile ? 20 : 50} scale={[16, 90, 12]} size={2} speed={reduce ? 0 : 0.25} color={colors.accent} />
      </group>

      <Exhibits colors={colors} mobile={mobile} reduce={reduce} />
    </>
  );
}

export default function WorldBackdrop() {
  const { theme } = useTheme();
  const colors = getPalette(theme).three;
  const reduce = !!useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    // Page height is measured only when the layout changes, not on every scroll event.
    let maxScroll = 1;
    let frame = 0;

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    const apply = () => {
      frame = 0;
      sceneState.progress = Math.min(1, window.scrollY / maxScroll);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onResize = () => {
      setMobile(window.innerWidth < 768);
      measure();
      apply();
    };
    const onMove = (e: MouseEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);

    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 36], fov: 50 }}
        dpr={1}
        frameloop="always" /* the background must keep animating for every section */
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene colors={colors} mobile={mobile} reduce={reduce} />
      </Canvas>
    </div>
  );
}