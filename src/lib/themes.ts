export type ThemeId = "green";

export type Palette = {
  id: ThemeId;
  label: string;
  swatch: [string, string];
  three: { primary: string; secondary: string; accent: string };
};

export const themes: Palette[] = [
  {
    id: "green",
    label: "Green",
    swatch: ["#10B981", "#14B8A6"],
    three: { primary: "#10B981", secondary: "#14B8A6", accent: "#34D399" },
  },
];

export const defaultTheme: ThemeId = "green";

export function getPalette(id?: ThemeId): Palette {
  return themes.find((t) => t.id === id) ?? themes[0];
}