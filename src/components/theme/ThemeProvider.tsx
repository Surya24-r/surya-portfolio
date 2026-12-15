"use client";

import type { ReactNode } from "react";

export type Theme = "green";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useTheme() {
  return { theme: "green" as Theme, setTheme: (_theme: Theme) => {} };
}