export type ThemeId = "aurora" | "ember" | "emerald";

export type Palette = {
  id: ThemeId;
  label: string;
  swatch: [string, string];
  three: { primary: string; secondary: string; accent: string };
};

export const themes: Palette[] = [
  {
    id: "aurora",
    label: "Aurora",
    swatch: ["#8b5cf6", "#3b82f6"],
    three: { primary: "#8b5cf6", secondary: "#3b82f6", accent: "#22d3ee" },
  },
  {
    id: "ember",
    label: "Ember",
    swatch: ["#f97316", "#f43f5e"],
    three: { primary: "#f97316", secondary: "#f43f5e", accent: "#fbbf24" },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: ["#10b981", "#14b8a6"],
    three: { primary: "#10b981", secondary: "#14b8a6", accent: "#38bdf8" },
  },
];

export const defaultTheme: ThemeId = "aurora";

export function getPalette(id: ThemeId): Palette {
  return themes.find((t) => t.id === id) ?? themes[0];
}