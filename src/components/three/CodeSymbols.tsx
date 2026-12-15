"use client";

import { Float, Html } from "@react-three/drei";

const SYMBOLS: { s: string; p: [number, number, number] }[] = [
  { s: "</>", p: [-4.2, 2.6, 1] },
  { s: "{ }", p: [3.8, 1.8, -1] },
  { s: "=>", p: [-2.6, -1.8, 0] },
  { s: "def", p: [2.6, -2.6, 2] },
  { s: "async", p: [-4.6, -3.4, -1] },
  { s: "npm", p: [4.6, 3.6, 0] },
  { s: "SELECT", p: [0, 3.8, -2] },
  { s: "()", p: [1.4, -4.2, 1] },
];

export default function CodeSymbols({ count = 8 }: { count?: number }) {
  return (
    <>
      {SYMBOLS.slice(0, count).map(({ s, p }, i) => (
        <Float key={s} speed={1 + i * 0.15} floatIntensity={1.2} rotationIntensity={0.2}>
          <group position={p}>
            <Html center distanceFactor={14} style={{ pointerEvents: "none" }}>
              <span className="font-mono text-sm text-accent-cyan/60 drop-shadow-[0_0_8px_rgb(var(--accent-cyan)/0.6)]">
                {s}
              </span>
            </Html>
          </group>
        </Float>
      ))}
    </>
  );
}