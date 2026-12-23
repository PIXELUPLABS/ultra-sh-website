/*
 * The globe's geometry and turning maths. The mesh is a sphere of hexagons (with the twelve pentagons any such sphere
 * has) and the frame round it a dashed icosahedron, one corner standing over each pentagon, as in Figma 3601:104.
 * Axes: x to the right, y down, z towards the viewer; every point is on the unit sphere.
 */

export type Vec3 = [number, number, number];
/** a rotation, its rows one after another */
export type Mat3 = [number, number, number, number, number, number, number, number, number];
export type Edge = [number, number];

/** How finely each of the icosahedron's faces is divided: 4 gives 162 cells. */
const DIVISIONS = 4;

export const dot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v: Vec3): Vec3 => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const midpoint = (...p: Vec3[]): Vec3 => unit([0, 1, 2].map((i) => p.reduce((s, v) => s + v[i], 0)) as Vec3);

const PHI = (1 + Math.sqrt(5)) / 2;
/** The frame's twelve corners; each one's opposite is six places on. */
export const CORNERS: Vec3[] = (
  [[0, 1, PHI], [0, 1, -PHI], [1, PHI, 0], [-1, PHI, 0], [PHI, 0, 1], [-PHI, 0, 1],
   [0, -1, -PHI], [0, -1, PHI], [-1, -PHI, 0], [1, -PHI, 0], [-PHI, 0, -1], [PHI, 0, -1]] as Vec3[]
).map(unit);

const touching = (a: number, b: number) => dot(CORNERS[a], CORNERS[b]) > 0.4;

export const FRAME_EDGES: Edge[] = CORNERS.flatMap((_, a) => CORNERS.flatMap((__, b) => (b > a && touching(a, b) ? [[a, b] as Edge] : [])));

/** The hexagon mesh: divide each face of the icosahedron into triangles, then join the centres of neighbouring ones. */
export function buildMesh(): { points: Vec3[]; edges: Edge[] } {
  const points: Vec3[] = [];
  const edges: Edge[] = [];
  /** a triangle's side → the first triangle met along it */
  const sides = new Map<string, number>();
  const n = DIVISIONS;
  const add = (t: Vec3[]) => {
    const id = points.push(midpoint(...t)) - 1;
    t.forEach((p, i) => {
      const key = midpoint(p, t[(i + 1) % 3]).map((v) => Math.round(v * 1e4) + 0).join();
      const other = sides.get(key);
      if (other === undefined) sides.set(key, id);
      else edges.push([other, id]);
    });
  };
  for (let a = 0; a < 12; a++)
    for (let b = a + 1; b < 12; b++)
      for (let c = b + 1; c < 12; c++) {
        if (!touching(a, b) || !touching(b, c) || !touching(a, c)) continue;
        const at = (i: number, j: number): Vec3 =>
          unit([0, 1, 2].map((k) => CORNERS[a][k] * (n - i - j) + CORNERS[b][k] * i + CORNERS[c][k] * j) as Vec3);
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n - i; j++) {
            add([at(i, j), at(i + 1, j), at(i, j + 1)]);
            if (i + j < n - 1) add([at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]);
          }
      }
  return { points, edges };
}

export const IDENTITY: Mat3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export const turn = (m: Mat3, v: Vec3): Vec3 => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];

const multiply = (a: Mat3, b: Mat3): Mat3 => {
  const col = (i: number) => turn(a, [b[i], b[i + 3], b[i + 6]]);
  const x = col(0), y = col(1), z = col(2);
  return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]];
};

/** `m`, then turned about the vector `w` by its length in radians (kept a true rotation, however often it is applied). */
export function rotate(m: Mat3, w: Vec3): Mat3 {
  const angle = Math.hypot(...w);
  if (angle < 1e-9) return m;
  const [x, y, z] = unit(w);
  const c = Math.cos(angle), s = Math.sin(angle), k = 1 - c;
  const r = multiply([c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k], m);
  const a = unit([r[0], r[1], r[2]]);
  const b = unit(cross(cross(a, [r[3], r[4], r[5]]), a));
  return [...a, ...b, ...cross(a, b)] as Mat3;
}

/** The shortest turn that takes direction `from` to `to`, as a vector (its axis, as long as the angle). */
export function shortestTurn(from: Vec3, to: Vec3): Vec3 {
  const axis = cross(from, to);
  const sin = Math.hypot(...axis);
  const angle = Math.atan2(sin, dot(from, to));
  // straight behind: any way round will do; take it sideways
  if (sin < 1e-4) return [0, angle, 0];
  return [(axis[0] / sin) * angle, (axis[1] / sin) * angle, (axis[2] / sin) * angle];
}

/** The point of the near side seen at (x, y). */
export const facing = (x: number, y: number): Vec3 => [x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y))];
