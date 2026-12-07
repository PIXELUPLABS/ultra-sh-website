import type { Point } from "./path";

export interface Ellipse {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** tilt, in radians */
  phi: number;
}

/** Least-squares ellipse through a set of points: centre, half-axes and tilt. */
export function fitEllipse(pts: Point[]): Ellipse {
  const M = Array.from({ length: 5 }, () => new Array<number>(6).fill(0));
  pts.forEach(([x, y]) => {
    const v = [x * x, x * y, y * y, x, y];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) M[r][c] += v[r] * v[c];
      M[r][5] += v[r];
    }
  });
  for (let c = 0; c < 5; c++) {
    let p = c;
    for (let r = c + 1; r < 5; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < 5; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k < 6; k++) M[r][k] -= f * M[c][k]; }
  }
  const [a, b, c, d, e] = M.map((row, r) => row[5] / row[r]);
  const den = 4 * a * c - b * b;
  const cx = (b * e - 2 * c * d) / den, cy = (b * d - 2 * a * e) / den;
  const F0 = (d * cx + e * cy) / 2 - 1;
  const phi = 0.5 * Math.atan2(b, a - c), co = Math.cos(phi), si = Math.sin(phi);
  const A = a * co * co + b * co * si + c * si * si, C = a * si * si - b * co * si + c * co * co;
  return { cx, cy, rx: Math.sqrt(-F0 / A), ry: Math.sqrt(-F0 / C), phi };
}
