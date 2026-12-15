"use client";

import dynamic from "next/dynamic";
import { useTheme } from "../theme/ThemeProvider";
import { getPalette } from "@/lib/themes";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent-purple border-t-transparent" />
    </div>
  ),
});

export default function HeroOrb() {
  const { theme } = useTheme();
  return (
    <div className="h-full w-full">
      <Scene3D colors={getPalette(theme).three} />
    </div>
  );
}