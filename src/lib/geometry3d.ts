import { BufferGeometry, Float32BufferAttribute } from "three";

export type V3 = [number, number, number];

// Builds one line-segments geometry from a list of point pairs (cheap to render).
export function segmentsGeometry(pairs: [V3, V3][]): BufferGeometry {
  const arr = new Float32Array(pairs.length * 6);
  pairs.forEach(([a, b], i) => {
    arr.set([a[0], a[1], a[2], b[0], b[1], b[2]], i * 6);
  });
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(arr, 3));
  return geo;
}