"use client";

import type { ReactNode } from "react";
import { defaultTheme } from "@/lib/themes";

// Single fixed theme. The switcher has been removed.
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useTheme() {
  return { theme: defaultTheme, setTheme: () => {} };
}