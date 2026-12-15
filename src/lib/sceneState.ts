// Shared between the DOM (scroll, mouse, project cards) and the 3D world.
// Plain mutable object so the 3D loop can read it every frame without React re-renders.

export type SceneColors = { primary: string; secondary: string; accent: string };

export const SECTION_COUNT = 10;
export const SECTION_SPACING = 9;

export const sceneState = {
  progress: 0, // 0 to 1, page scroll progress
  pointerX: 0, // -1 to 1
  pointerY: 0, // -1 to 1
  hovered: -1, // project index under the cursor
  selected: -1, // project index spotlighted by click
  pulse: 0, // timestamp of the last click
  intro: 0, // 0 to 1, camera fly-in
};