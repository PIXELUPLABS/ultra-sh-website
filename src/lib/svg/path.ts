export type Point = [number, number];
export type PathSegment = ["M", Point] | ["L", Point] | ["C", Point, Point, Point] | ["Q", Point, Point] | ["Z"];

/**
 * Absolute path data (M L H V C Q Z, as Figma exports it) → segments of absolute points, so a shape can
 * be re-drawn through any point map (e.g. a fan blade turned in perspective) without transforming its
 * stroke. Returns null for anything else.
 */
export function parsePath(d: string): PathSegment[] | null {
  const tk = d.match(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || [];
  const segs: PathSegment[] = [];
  let i = 0, cmd = "", x = 0, y = 0, sx = 0, sy = 0;
  const num = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    if (/[A-Za-z]/.test(tk[i])) cmd = tk[i++];
    if (cmd === "M") { x = num(); y = num(); sx = x; sy = y; segs.push(["M", [x, y]]); cmd = "L"; }
    else if (cmd === "L") { x = num(); y = num(); segs.push(["L", [x, y]]); }
    else if (cmd === "H") { x = num(); segs.push(["L", [x, y]]); }
    else if (cmd === "V") { y = num(); segs.push(["L", [x, y]]); }
    else if (cmd === "C") { const a: Point = [num(), num()], b: Point = [num(), num()]; x = num(); y = num(); segs.push(["C", a, b, [x, y]]); }
    else if (cmd === "Q") { const a: Point = [num(), num()]; x = num(); y = num(); segs.push(["Q", a, [x, y]]); }
    else if (cmd === "Z" || cmd === "z") { segs.push(["Z"]); x = sx; y = sy; if (i < tk.length && !/[A-Za-z]/.test(tk[i])) return null; }
    else return null;
  }
  return segs;
}

/** Every point of a path moved through `map` (Z left as is). */
export function mapPath(segs: PathSegment[], map: (p: Point) => Point): PathSegment[] {
  return segs.map((sg) => (sg[0] === "Z" ? sg : ([sg[0], ...(sg.slice(1) as Point[]).map(map)] as PathSegment)));
}

/** Segments back to path data, each point written by `fmt` ("x y"). */
export function serializePath(segs: PathSegment[], fmt: (p: Point) => string): string {
  return segs.map((sg) => (sg[0] === "Z" ? "Z" : sg[0] + (sg.slice(1) as Point[]).map(fmt).join(" "))).join("");
}

/** The end point of every segment (the shape's corners). */
export const endPoints = (segs: PathSegment[]): Point[] =>
  segs.filter((s) => s[0] !== "Z").map((s) => s[s.length - 1] as Point);
